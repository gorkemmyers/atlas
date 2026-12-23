#!/usr/bin/env python3
"""Yazı tipleri: Overpass (karayolu levhası yazısından türeyen açık yazı tipi) + Source Serif 4 italik (yalnız harita su adları).
İkisi de SIL Open Font License 1.1. Dosyalar siteden yüklenir; Google Fonts isteği yok.
  npm i @fontsource-variable/overpass @fontsource-variable/source-serif-4 ; pip install fonttools brotli
  python3 build-fonts.py <node_modules> <assets/fonts>
Değişiklikler: ağırlık 400–800 ile sınırlı; dikey ölçü büyük harf satır kutusunda ortalanacak biçimde düzeltildi (düğme ve levhalarda yazı yukarı kaçıyordu)."""
import sys, os
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset
nm, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
def rename(t, fam):
    for r in t['name'].names:
        if r.nameID in (1, 16): r.string = fam
        elif r.nameID in (4,): r.string = fam
        elif r.nameID in (6,): r.string = fam.replace(' ', '')
def metrics(t, cap):
    h, o = t['hhea'], t['OS/2']; tot = h.ascent - h.descent
    asc = round(tot / 2 + cap / 2); desc = tot - asc
    h.ascent, h.descent, h.lineGap = asc, -desc, 0
    o.sTypoAscender, o.sTypoDescender, o.sTypoLineGap = asc, -desc, 0
    o.usWinAscent, o.usWinDescent = max(asc, o.usWinAscent), max(desc, o.usWinDescent)
for sub in ('latin', 'latin-ext', 'vietnamese', 'cyrillic', 'cyrillic-ext'):
    t = TTFont(f'{nm}/@fontsource-variable/overpass/files/overpass-{sub}-wght-normal.woff2')
    t = instancer.instantiateVariableFont(t, {'wght': (400, 800)})
    metrics(t, 1400); rename(t, 'Atlas Overpass'); t.flavor = 'woff2'
    p = f'{out}/overpass-{sub}.woff2'; t.save(p); print(p, os.path.getsize(p) // 1024, 'KB')
uni = list(range(0x20, 0x7f)) + list(range(0xa0, 0x100)) + [0x11e, 0x11f, 0x130, 0x131, 0x15e, 0x15f, 0x2019, 0x2013]
paths = []
for sub in ('latin', 'latin-ext'):
    t = TTFont(f'{nm}/@fontsource-variable/source-serif-4/files/source-serif-4-{sub}-wght-italic.woff2')
    t = instancer.instantiateVariableFont(t, {'wght': 500})
    s = subset.Subsetter(subset.Options(layout_features=['kern', 'liga'], hinting=False)); s.populate(unicodes=uni); s.subset(t)
    rename(t, 'Atlas Serif'); t.flavor = 'woff2'
    p = f'{out}/serif-italic-{sub}.woff2'; t.save(p); print(p, os.path.getsize(p) // 1024, 'KB')
