/* dump-relief-geo.cjs <klasör> : ülke sınırlarını ve dünya karasını tools/build-relief.py için <klasör>/json/ altına yazar */
const path=require('path'),OUT=process.argv[2]||'relief-src',JS=path.join(__dirname,'..','js');require('fs').mkdirSync(path.join(OUT,'json'),{recursive:true});
const fs=require('fs'),vm=require('vm');const w={};w.window=w;const ctx=vm.createContext(w);
const F={vietnam:['geo.js','VN_GEO'],guneyasya:['geo-asia.js','AS_GEO'],russia:['geo-russia.js','RU_GEO'],turkiye:['geo-turkiye.js','TR_GEO'],japan:['geo-japan.js','JP_GEO'],indonesia:['geo-indonesia.js','ID_GEO'],brazil:['geo-brazil.js','BR_GEO'],mexico:['geo-mexico.js','MX_GEO'],guneykore:['geo-guneykore.js','KR_GEO']};
vm.runInContext(fs.readFileSync(path.join(JS,'world-geo.js'),'utf8'),ctx);
const land=w.WORLD_GEO.l.map(q=>{let x=q[0],y=q[1];const o=[x/100,y/100];for(let j=2;j+1<q.length;j+=2){x+=q[j];y+=q[j+1];o.push(x/100,y/100);}return o;});
fs.writeFileSync(path.join(OUT,'json','world.json'),JSON.stringify(land));
function parse(d){const rings=[];let cur=null,x=0,y=0,m;const re=/([Mlz])([^Mlz]*)/g;while((m=re.exec(d))){const c=m[1];if(c==='z'){if(cur&&cur.length)rings.push(cur);cur=null;continue;}const n=(m[2].match(/-?(?:\d+\.?\d*|\.\d+)/g)||[]).map(Number);if(c==='M'){if(cur&&cur.length)rings.push(cur);x=n[0];y=n[1];cur=[x,y];for(let i=2;i+1<n.length;i+=2){x+=n[i];y+=n[i+1];cur.push(x,y);}}else{if(!cur)cur=[x,y];for(let i=0;i+1<n.length;i+=2){x+=n[i];y+=n[i+1];cur.push(+x.toFixed(2),+y.toFixed(2));}}}if(cur&&cur.length)rings.push(cur);return rings;}
for(const id in F){vm.runInContext(fs.readFileSync(path.join(JS,F[id][0]),'utf8'),ctx);const G=w[F[id][1]];const u={};for(const k in G.p)u[k]=parse(G.p[k].d);
 fs.writeFileSync(path.join(OUT,'json',id+'.json'),JSON.stringify({K:G.K,lon0:G.lon0,yTop:G.yTop,bbox:G.bbox,fit:G.fit||G.bbox,u}));}
console.log('ok');
