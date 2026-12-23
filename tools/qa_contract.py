#!/usr/bin/env python3
"""Sözleşme testi: her bölge × her sekme.
Kontrol eder:
  1. Sayfa hatası / konsol hatası yok (yazı tipi ve harita karosu ağ hataları sayılmaz)
  2. Harita olan her ekranda tam bir 'Harita ayarları' düğmesi var (#map-settings-btn) ve pencere açılınca
     Zemin · Etiketler · Renk satırları var
  3. Yatay taşma yok
  4. Bilgi kartı ekrana sığar: üst çubuğa, harita düğmelerine ve ekranın altına binmez; içindeki kutularda yazı kesilmez
  5. Ülkenin tamamı görünürken fotoğraf iğneleri birbirine binmez, görüntüleyicideki her kartın bir iğnesi vardır, iğneler ülkenin en çok %5'ini örter
Kullanım: python3 tools/qa_contract.py [bölge-kimlikleri…]  (boşsa hepsi) — çıktı: kısa özet + hatalar
"""
import json, sys, os
from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
URL = 'file://' + os.path.join(ROOT, 'index.html')
ONLY = set(sys.argv[1:])
IGNORE = ('ERR_TUNNEL', 'ERR_NAME_NOT_RESOLVED', 'ERR_INTERNET_DISCONNECTED', 'ERR_CONNECTION', 'fonts.g', 'tile.', 'server.arcgis', 'wikimedia', 'Failed to load resource')

def main():
    fails, total = [], 0
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--allow-file-access-from-files'])
        for (w, h, tag) in ((1280, 800, 'masaüstü'), (390, 780, 'telefon')):
            pg = b.new_page(viewport={'width': w, 'height': h})
            errs = []
            pg.on('console', lambda m: errs.append(('console', m.text)) if m.type == 'error' and not any(x in m.text for x in IGNORE) else None)
            pg.on('pageerror', lambda e: errs.append(('pageerror', str(e))))
            pg.goto(URL); pg.wait_for_timeout(1500)
            regs = pg.evaluate("Regions.list.map(r => ({id:r.id, secs:r.sections.map(s => ({id:s.id, view:s.view, hidden:!!s.hidden}))}))")
            for r in regs:
                if ONLY and r['id'] not in ONLY: continue
                for s in r['secs']:
                    total += 1
                    errs.clear()
                    hash_ = '#%s-%s' % (r['id'], s['id'])
                    pg.evaluate("location.hash = %s" % json.dumps(hash_))
                    pg.wait_for_timeout(700)
                    info = pg.evaluate("""() => {
                      const btns = document.querySelectorAll('#map-settings-btn').length;
                      const pop = !!document.querySelector('#map-settings-pop');
                      const over = document.documentElement.scrollWidth > window.innerWidth + 2;
                      const maps = document.querySelectorAll('.stage.map, .stage .map').length;
                      return {btns, pop, over, maps, ok: !!document.querySelector('.layout')};
                    }""")
                    probs = []
                    if not info['ok']: probs.append('ekran kurulmadı')
                    if info['maps'] and info['btns'] != 1: probs.append('harita ayarları düğmesi %d adet' % info['btns'])
                    if info['maps'] and info['btns'] == 1:
                        pg.evaluate("window.VNApp && VNApp.sheet && VNApp.sheet.enabled && VNApp.sheet.snap('peek', {instant:true})"); pg.wait_for_timeout(250)
                        pg.click('#map-settings-btn', timeout=4000); pg.wait_for_timeout(150)
                        txt = pg.evaluate("document.querySelector('#map-settings-pop') ? document.querySelector('#map-settings-pop').innerText : ''")
                        for need in ('Zemin', 'Etiketler', 'Renk'):
                            if need not in txt: probs.append('pencerede "%s" yok' % need)
                        pg.keyboard.press('Escape'); pg.wait_for_timeout(50)
                    if info['over']: probs.append('yatay taşma')
                    probs += pg.evaluate("""() => {
                      const out = [], q = s => document.querySelector(s), box = e => e.getBoundingClientRect(), wide = document.documentElement.dataset.mode === 'wide';
                      const hit = (a, b, m) => a.left < b.right - m && a.right > b.left + m && a.top < b.bottom - m && a.bottom > b.top + m;
                      const p = q('.panel'), c = q('.map-ctrl'), bar = q('.brand');
                      if (wide && p) {
                        const r = box(p);
                        if (r.bottom > innerHeight + 1 || r.top < box(bar).bottom - 1) out.push('kart ekrana sığmıyor');
                        if (c && hit(r, box(c), 1)) out.push('kart harita düğmelerine biniyor');
                      }
                      document.querySelectorAll('.tl-t, .preset, .vt, .opt, .btn, .tb-btn').forEach(e => { if (e.offsetParent && (e.scrollWidth > e.clientWidth + 2 || e.scrollHeight > e.clientHeight + 3)) out.push('yazı kesiliyor: ' + e.className + ' ' + e.textContent.trim().slice(0, 40)); });
                      const ps = [...document.querySelectorAll('.mp')], cards = document.querySelectorAll('.vt').length;
                      if (cards && ps.length !== cards) out.push('iğne ' + ps.length + ', kart ' + cards);
                      let n = 0; ps.forEach((a, i) => ps.slice(i + 1).forEach(b => { if (hit(box(a), box(b), 1)) n++; }));
                      if (n) out.push(n + ' iğne çifti üst üste');
                      if (ps.length && !q('.map-pop')) {                       /* iğneler ülkenin üstünü örtmemeli */
                        const pb = ps.map(box), st = box(q('.stage')), hide = [...document.querySelectorAll('.mp, .mp-ln, .mp-dot')]; let land = 0, cov = 0;
                        hide.forEach(e => { e.style.visibility = 'hidden'; });
                        for (let y = Math.max(0, st.top) + 5; y < Math.min(innerHeight, st.bottom); y += 9) for (let x = st.left + 5; x < st.right; x += 9) {
                          const e = document.elementFromPoint(x, y); if (!e || !e.classList.contains('f')) continue;
                          land++; if (pb.some(b => x > b.left && x < b.right && y > b.top && y < b.bottom)) cov++;
                        }
                        hide.forEach(e => { e.style.visibility = ''; });
                        if (land && cov / land > .05) out.push('iğneler ülkenin %' + Math.round(100 * cov / land) + ' kadarını örtüyor');
                      }
                      return out.slice(0, 5);
                    }""")
                    for e in errs[:3]: probs.append('%s: %s' % e)
                    if probs: fails.append('[%s] %s %s' % (tag, hash_, '; '.join(probs)))
            pg.close()
        b.close()
    print('Bakılan ekran: %d (iki ekran boyu dahil değil, her boyda ayrı sayılır)' % total)
    if fails:
        print('SORUN %d:' % len(fails))
        for f in fails[:80]: print(' -', f)
        return 1
    print('TEMİZ: tüm ekranlar sözleşmeye uyuyor')
    return 0

if __name__ == '__main__':
    sys.exit(main())
