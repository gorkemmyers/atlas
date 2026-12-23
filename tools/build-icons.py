#!/usr/bin/env python3
"""build-icons.py — uygulama simgeleri (assets/icons/*.png) ve paylaşım görseli (og-image.jpg). Playwright + Chromium gerekir.
   Çizim: kilometre taşı (favicon.svg) ve ana sayfanın dünya kabartması. Kullanım: python3 tools/build-icons.py"""
import pathlib, re
from playwright.sync_api import sync_playwright
R = pathlib.Path(__file__).resolve().parent.parent
svg = re.sub(r'viewBox="[^"]+"', 'viewBox="0 0 28 32"', (R / 'favicon.svg').read_text(encoding='utf8'))
def icon(px, h, bg): return f'<body style="margin:0;width:{px}px;height:{px}px;display:grid;place-items:center;background:{bg}">' + svg.replace('<svg ', f'<svg style="height:{h}px" ', 1)
OG = f"""<style>@font-face{{font-family:O;font-weight:400 800;src:url(assets/fonts/overpass-latin.woff2)}}@font-face{{font-family:O;font-weight:400 800;src:url(assets/fonts/overpass-latin-ext.woff2);unicode-range:U+0100-02BA}}
body{{margin:0;width:1200px;height:630px;position:relative;overflow:hidden;background:#c6dce3;font-family:O;color:#17323a}}
.w{{position:absolute;left:150px;top:-118px;width:2700px}} .f{{position:absolute;inset:0;background:linear-gradient(90deg,rgba(237,242,241,1) 0 30%,rgba(237,242,241,.94) 48%,rgba(237,242,241,0) 68%)}}
.t{{position:absolute;left:72px;top:0;height:630px;width:600px;display:flex;flex-direction:column;justify-content:center;gap:26px}} .b{{display:flex;align-items:center;gap:18px;font-size:44px;font-weight:800}} .b svg{{height:66px}}
h1{{margin:0;font-size:76px;line-height:1.04;font-weight:800;letter-spacing:-.012em}} p{{margin:0;font-size:29px;line-height:1.38;color:#41595f}}</style>
<img class="w" src="assets/relief/world.webp"><div class="f"></div><div class="t"><div class="b">{svg}Atlas</div><h1>Ülkeyi bildin, sıra bölgesinde</h1><p>GeoGuessr için Türkçe ve ücretsiz bölge çalışma haritaları</p></div>"""
with sync_playwright() as p:
    b = p.chromium.launch(args=['--no-sandbox', '--allow-file-access-from-files'])
    def shot(html, w, h, out, clear=False):
        f = R / '_simge.html'; f.write_text('<!doctype html><meta charset="utf-8">' + html, encoding='utf8')
        g = b.new_page(viewport={'width': w, 'height': h}); g.goto(f.as_uri()); g.evaluate('document.fonts.ready'); g.wait_for_timeout(300); g.screenshot(path=str(R / out), omit_background=clear, **({'quality': 84} if out.endswith('.jpg') else {})); g.close(); f.unlink()
    shot(icon(180, 132, '#edf2f1'), 180, 180, 'assets/icons/icon-180.png')
    shot(icon(192, 176, 'transparent'), 192, 192, 'assets/icons/icon-192.png', True)
    shot(icon(512, 470, 'transparent'), 512, 512, 'assets/icons/icon-512.png', True)
    shot(icon(512, 300, '#edf2f1'), 512, 512, 'assets/icons/icon-mask-512.png')
    shot(OG, 1200, 630, 'og-image.jpg')
    b.close()
print('tamam')
