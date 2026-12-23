#!/usr/bin/env python3
"""Kabartma zeminleri: Natural Earth (kamu malı) arazi örtüsü ve gölgeli kabartma, her ülkenin kendi izdüşümünde webp.
   Çıktı: <id>-c.webp (çevre, soluk), <id>-u.webp (uzak çevre: geniş ekranda bilgi kartının altı), <id>-n.webp (ülke, doğal renk), <id>-r.webp (ülke, nötr kabartma), <id>-p.webp (ülke sayfası levhası), world.webp, relief-index.js
   Yeni ülke eklerken:
     1. Kaynak (bir kez): Natural Earth 10m "Natural Earth I with Shaded Relief" (NE1_HR_LC) ve "Gray Earth/Shaded Relief" (SR_HR), 21600x10800.
        naturalearthdata.com'dan ya da PyPI basemap-data-hires / naturalearth raster paketlerinden. numpy dizisi olarak kaydet: $RELIEF/lc.npy (BGR, uint8), $RELIEF/sr.npy (uint8).
     2. node tools/dump-relief-geo.cjs $RELIEF      (sınırları $RELIEF/json/ altına yazar; listeye ülkeyi ekle)
     3. CFG ve VAR'a ülkeyi ekle; RELIEF=$RELIEF python3 tools/build-relief.py $RELIEF/out <id>   (hepsi için: all)
     4. webp dosyalarını assets/relief/ altına, relief-index.js dosyasını js/ altına kopyala."""
import json, math, sys, os
import cv2, numpy as np
D=os.environ.get('RELIEF','relief-src').rstrip('/')+'/'
LC=np.load(D+'lc.npy', mmap_mode='r'); SR=np.load(D+'sr.npy', mmap_mode='r')
H,W=SR.shape; PPD=W/360.0
RAD=math.pi/180
def unmerc(m): return (2*np.arctan(np.exp(m*RAD))-math.pi/2)/RAD
def merc(lat): return np.log(np.tan(math.pi/4+lat*RAD/2))/RAD

WARM=np.array([1.0,.962,.945],np.float32)
def grade(rgb, gamma=1.75, sat=1.0):
    """arazi örtüsü → basılı atlas mürekkebi: koyult, hafif ısıt; doygunluk düşük kalsın"""
    f=(rgb.astype(np.float32)/255.0)**gamma
    l=f.mean(axis=2,keepdims=True)
    return np.clip((l+(f-l)*sat)*WARM,0,1)
def glowmask(lm, minpx):
    """kıyı ışığı için kara maskesi: minik adalar ışık lekesi yapmasın"""
    n,lab,st,_=cv2.connectedComponentsWithStats((lm>=128).astype(np.uint8),connectivity=8)
    keep=np.zeros(n,bool); keep[1:]=st[1:,cv2.CC_STAT_AREA]>=minpx
    return (~keep[lab]).astype(np.uint8)
def shade(sr, power=1.0):          # 206 = düz arazi
    s=sr.astype(np.float32)/206.0
    return np.where(s<1, s**power, 1+(s-1)*0.9*power)

_cache={}
def pyr(factor):
    """kaynağı tam sayı kat küçült (alan ortalaması): örtüşme önler"""
    if factor<=1: return LC,SR,1
    if factor not in _cache:
        _cache[factor]=(cv2.resize(np.asarray(LC),(W//factor,H//factor),interpolation=cv2.INTER_AREA), cv2.resize(np.asarray(SR),(W//factor,H//factor),interpolation=cv2.INTER_AREA), factor)
    return _cache[factor]

def sample(G, win, px):
    """win (harita birimi) → px genişlikte örnek: (lc float bgr→rgb, sr)"""
    x0,y0,x1,y1=win; w=px; h=int(round(px*(y1-y0)/(x1-x0)))
    upp=(x1-x0)/w; srcpx=0.6*upp    # çıktı pikseli başına kaynak pikseli
    f=max(1,int(math.floor(srcpx)))
    lc,sr,f=pyr(f); hh,ww=sr.shape
    xs=(np.arange(w)+.5)*upp+x0; ys=(np.arange(h)+.5)*upp+y0
    lon=xs/G['K']+G['lon0']; lat=unmerc(G['yTop']-ys/G['K'])
    mx=((lon+180)%360)*PPD/f-.5; my=np.clip((90-lat)*PPD/f-.5,0,hh-1)
    # sarma: kaynağa sağdan şerit ekle
    pad=8
    lcp=np.concatenate([lc,lc[:, :pad]],axis=1); srp=np.concatenate([sr,sr[:, :pad]],axis=1)
    mapx=np.repeat(np.maximum(mx,0)[None,:].astype(np.float32),h,0); mapy=np.repeat(my[:,None].astype(np.float32),w,1)
    a=cv2.remap(np.asarray(lcp),mapx,mapy,cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE) if mapx.max()<32000 and lcp.shape[1]<32000 else None
    b=cv2.remap(np.asarray(srp),mapx,mapy,cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
    bad=(my<=0)|(my>=hh-1)
    return a[:,:,::-1], b, upp

def fill(rings_list, win, w, h, ss=3):
    x0,y0,x1,y1=win; s=w*ss/(x1-x0); m=np.zeros((h*ss,w*ss),np.uint8)
    for rings in rings_list:
        cs=[]
        for r in rings:
            a=np.asarray(r,np.float64).reshape(-1,2); cs.append(np.round((a-[x0,y0])*s*16).astype(np.int32))
        t=np.zeros_like(m) if len(cs)>1 else m
        cv2.fillPoly(t,cs,255,shift=4)
        if len(cs)>1: np.maximum(m,t,out=m)
    return cv2.resize(m,(w,h),interpolation=cv2.INTER_AREA)

PAPER=np.array([240,239,232],np.float32)/255
SEA=np.array([244,250,250],np.float32)/255
LAND=json.load(open(D+'json/world.json'))
def land_units(G, win):
    out=[]
    for q in LAND:
        a=np.asarray(q,np.float64).reshape(-1,2); lat=np.clip(a[:,1],-84.9,84.9)
        for sh in (-360,0,360):
            x=(a[:,0]+sh-G['lon0'])*G['K']
            if x.max()<win[0]-50 or x.min()>win[2]+50: continue
            out.append([np.column_stack([x,(G['yTop']-merc(lat))*G['K']]).ravel()])
    return out

def save(path, rgb, a=None, q=70):
    im=np.clip(rgb*255 if rgb.dtype!=np.uint8 else rgb,0,255).astype(np.uint8)[:,:,::-1]
    if a is not None: im=np.dstack([im,a])
    cv2.imwrite(path, im, [cv2.IMWRITE_WEBP_QUALITY,q]); return os.path.getsize(path)

def around(G, units, win, px, R):
    """ülkenin çevresi: soluk kara, kıyısı ışıklı saydam deniz. R: kıyı ışığının genişliği (harita birimi)"""
    a,b,upp=sample(G,win,px); h,w=b.shape
    lm=np.maximum(fill(land_units(G,win),win,w,h),fill(units,win,w,h))
    col=grade(a)*np.clip(shade(b,.85),.45,1.1)[...,None]
    col=col*.50+PAPER*.50
    dist=cv2.distanceTransform(glowmask(lm,60),cv2.DIST_L2,5)*upp       # birim (~km)
    glow=np.clip(1-dist/R,0,1)**1.5*.46
    A=np.where(lm>=128, lm, np.maximum(lm, (glow*255))).astype(np.uint8)
    lw=(lm.astype(np.float32)/255)[...,None]
    return col*lw+SEA*(1-lw), A, w, h

def far(id, out, win, px, R, q=46):
    """uzak çevre: geniş ekranda bilgi kartının altında ve yanında kalan yerler; düşük çözünürlük, kenarları denize karışır"""
    G=json.load(open(D+'json/'+id+'.json')); units=list(G['u'].values())
    rgb,A,w,h=around(G,units,win,px,R)
    top=(G['yTop']-179.)*G['K']; ys=(np.arange(h)+.5)/h*(win[3]-win[1])+win[1]      # 85. enlemin ötesi yok
    m=int(w*.035); ex=np.minimum(np.arange(w),np.arange(w)[::-1])/m; ey=np.minimum(np.arange(h),np.arange(h)[::-1])/m
    f=np.clip(np.minimum(ex[None,:],ey[:,None]),0,1)*np.clip((ys-top)/(m*(win[2]-win[0])/w),0,1)[:,None]
    A=(A*f).astype(np.uint8)
    print('uzak',id,(w,h),save(out+id+'-u.webp',rgb,A,q)//1024,'KB'); sys.stdout.flush()
    return [round(v,1) for v in win]

def region(id, out, win, pxc, ppu, q=(58,70,62)):
    G=json.load(open(D+'json/'+id+'.json')); units=list(G['u'].values())
    # --- çevre
    rgb,A,w,h=around(G,units,win,pxc,max(26,(win[2]-win[0])*.012))
    sz=[save(out+id+'-c.webp',rgb,A,q[0])]
    # --- ülke
    bb=G['bbox']; m=6; cw=[bb[0]-m,bb[1]-m,bb[2]+m,bb[3]+m]; px=int(round((cw[2]-cw[0])*ppu))
    a,b,upp=sample(G,cw,px); h2,w2=b.shape
    um=fill(units,cw,w2,h2)
    s=shade(b,1.12)
    n=grade(a,2.15,1.04)*np.clip(s,.44,1.15)[...,None]
    sz.append(save(out+id+'-n.webp',n,um,q[1]))
    g=np.clip(shade(b,1.35)*.925,.12,1.0)
    sz.append(save(out+id+'-r.webp',np.repeat(g[...,None],3,2),um,q[2]))
    print(id,'c',(w,h),'ülke',(w2,h2),'KB',[round(x/1024) for x in sz], 'win',[round(v) for v in win],'cw',[round(v,1) for v in cw]); sys.stdout.flush()
    return {'c':[round(v,1) for v in win],'n':[round(v,1) for v in cw]}

def plate(id, out, win, px, q=74, fade=.60):
    """ana sayfa levhası: ülke doğal renkte, çevre soluk, deniz saydam (kıyı ışığı alfa)"""
    G=json.load(open(D+'json/'+id+'.json')); units=list(G['u'].values())
    a,b,upp=sample(G,win,px); h,w=b.shape
    um=fill(units,win,w,h); lm=np.maximum(fill(land_units(G,win),win,w,h),um)
    s=shade(b,1.12); n=grade(a,2.15,1.04)*np.clip(s,.44,1.15)[...,None]
    c=grade(a)*np.clip(shade(b,.8),.5,1.1)[...,None]; c=c*(1-fade)+PAPER*fade
    # ülkenin çevresinde beyaz ışık: kesilip konmuş gibi öne çıkar
    d=cv2.distanceTransform((um<128).astype(np.uint8),cv2.DIST_L2,5); hal=np.clip(1-d/(px*.011),0,1)**1.3*.75
    c=c*(1-hal[...,None])+hal[...,None]
    k=(um.astype(np.float32)/255)[...,None]; lw=(lm.astype(np.float32)/255)[...,None]
    dist=cv2.distanceTransform(glowmask(lm,60),cv2.DIST_L2,5); glow=np.clip(1-dist/(px*.026),0,1)**1.5*.46
    glow=np.maximum(glow,hal*.95)
    A=np.where(lm>=128,lm,np.maximum(lm,glow*255)).astype(np.uint8)
    rgb=(n*k+c*(1-k))*lw+SEA*(1-lw)
    print('levha',id,(w,h),save(out+id+'-p.webp',rgb,A,q)//1024,'KB'); sys.stdout.flush()

def world(out, px=2880, lon0=-20, top=78., bot=-56., q=74):
    h=int(round(px*(top-bot)/360)); f=max(1,int(W/px)); lc,sr,f=pyr(f); hh,ww=sr.shape
    lon=(np.arange(px)+.5)/px*360+lon0; lat=top-(np.arange(h)+.5)/h*(top-bot)
    mx=((lon+180)%360)*PPD/f-.5; my=(90-lat)*PPD/f-.5
    lcp=np.concatenate([lc,lc[:,:8]],1); srp=np.concatenate([sr,sr[:,:8]],1)
    X=np.repeat(np.maximum(mx,0)[None,:].astype(np.float32),h,0); Y=np.repeat(my[:,None].astype(np.float32),px,1)
    a=cv2.remap(np.asarray(lcp),X,Y,cv2.INTER_CUBIC)[:,:,::-1]; b=cv2.remap(np.asarray(srp),X,Y,cv2.INTER_CUBIC)
    k=px/360.
    def ll(r,sh): r=np.asarray(r,np.float64).reshape(-1,2); return np.column_stack([(r[:,0]+sh-lon0)*k,(top-r[:,1])*k]).ravel()
    win=[0,0,px,h]
    lands=[]
    for r in LAND:
        x=np.asarray(r[0::2]);
        for sh in (0,360):
            if x.max()+sh<lon0-2 or x.min()+sh>lon0+362: continue
            lands.append([ll(r,sh)])
    cov=[]
    for id in ('vietnam','guneyasya','russia','turkiye','japan','indonesia','brazil','mexico','guneykore'):
        G=json.load(open(D+'json/'+id+'.json'))
        for rings in G['u'].values():
            for sh in (0,360):
                rr=[]
                for r in rings:
                    p=np.asarray(r,np.float64).reshape(-1,2); lo=p[:,0]/G['K']+G['lon0']+sh; la=unmerc(G['yTop']-p[:,1]/G['K'])
                    if lo.max()<lon0-2 or lo.min()>lon0+362: continue
                    rr.append(np.column_stack([(lo-lon0)*k,(top-la)*k]).ravel())
                if rr: cov.append(rr)
    um=fill(cov,win,px,h); lm=np.maximum(fill(lands,win,px,h),um)
    s=shade(b,1.1); n=grade(a,2.15,1.04)*np.clip(s,.46,1.15)[...,None]
    c=grade(a)*np.clip(shade(b,.8),.5,1.1)[...,None]; c=c*.42+PAPER*.58
    d=cv2.distanceTransform((um<128).astype(np.uint8),cv2.DIST_L2,5); hal=np.clip(1-d/9.,0,1)**1.3*.8; c=c*(1-hal[...,None])+hal[...,None]
    kk=(um.astype(np.float32)/255)[...,None]; lw=(lm.astype(np.float32)/255)[...,None]
    dist=cv2.distanceTransform(glowmask(lm,90),cv2.DIST_L2,5); glow=np.maximum(np.clip(1-dist/24.,0,1)**1.5*.44,hal*.9)
    A=np.where(lm>=128,lm,np.maximum(lm,glow*255)).astype(np.uint8)
    print('dünya',(px,h),save(out+'world.webp',(n*kk+c*(1-kk))*lw+SEA*(1-lw),A,q)//1024,'KB')

CFG={ # çevre genişlik, yükseklik (birim), çevre px, ülke px/birim, levha penceresi, levha px
 'vietnam':  (4400,2900,2000,1.25,[-140,-60,900,1640],800),
 'guneyasya':(8200,6600,2100,.50,[250,0,3950,3850],850),
 'russia':   (25000,16500,2200,.13,[-1100,100,18600,10600],1500),
 'turkiye':  (3600,3900,1800,1.0,[-300,60,2240,1120],1100),
 'japan':    (7600,6200,2000,.75,[-200,0,2800,3050],850),
 'indonesia':(8200,7600,2000,.48,[-250,-150,5050,2050],1500),
 'brazil':   (10500,8800,2000,.48,[-500,-250,4500,4650],850),
 'mexico':   (7200,7000,2000,.65,[-250,-60,3450,2540],900),
 'guneykore':(2200,2000,1500,1.7,[-60,20,1020,900],850) }
FAR={ # uzak çevre penceresi (birim) ve genişlik (px)
 'vietnam':  ([-3000,-700,2600,2300],1300),
 'guneyasya':([-4700,-1500,6400,5200],1400),
 'russia':   ([-25500,-5200,21300,19600],1700),
 'turkiye':  ([-3500,-1500,3000,2500],1400),
 'japan':    ([-4300,-1700,5200,4600],1300),
 'indonesia':([-7600,-3900,6600,5800],1600),
 'brazil':   ([-6700,-2300,7500,6600],1400),
 'mexico':   ([-5600,-2500,5400,4700],1400),
 'guneykore':([-1200,-600,1600,1500],1200) }
VAR={'vietnam':'VN_GEO','guneyasya':'AS_GEO','russia':'RU_GEO','turkiye':'TR_GEO','japan':'JP_GEO','indonesia':'ID_GEO','brazil':'BR_GEO','mexico':'MX_GEO','guneykore':'KR_GEO'}
if __name__=='__main__':
    out=sys.argv[1].rstrip('/')+'/'; os.makedirs(out,exist_ok=True); what=sys.argv[2:] or ['all']
    ids=list(CFG) if 'all' in what or not [x for x in what if x in CFG] else [x for x in what if x in CFG]; meta={}
    for id in ids:
        G=json.load(open(D+'json/'+id+'.json')); bb=G['fit']; cx,cy=(bb[0]+bb[2])/2,(bb[1]+bb[3])/2
        ww,hh,pxc,ppu,pw,ppx=CFG[id]; win=[cx-ww/2,cy-hh/2,cx+ww/2,cy+hh/2]
        if id=='russia': win=[-3800,-2600,21200,13900]
        if '--uzak' in what:
            fw,fpx=FAR[id]; far(id,out,fw,fpx,max(26,(win[2]-win[0])*.012)); continue
        m=region(id,out,win,pxc,ppu); fw,fpx=FAR[id]
        meta[id]=dict(geo=VAR[id],u=far(id,out,fw,fpx,max(26,(win[2]-win[0])*.012)),**m)
        plate(id,out,pw,ppx)
    if ('all' in what or 'world' in what) and '--uzak' not in what: world(out)
    if 'all' in what and '--uzak' not in what:
        js='/* relief-index.js — kabartma görsellerinin harita penceresi (harita birimi). tools/build-relief.py üretir; elle değiştirme. */\n(function (g) { g.ATLAS_RELIEF = '+json.dumps(meta,separators=(',',':'))+'; })(typeof window !== \'undefined\' ? window : globalThis);\n'
        open(out+'relief-index.js','w',encoding='utf8').write(js)
