#!/usr/bin/env python3
"""Güney Asya yazıları için yazı tipleri: Noto (SIL Open Font License 1.1), yalnız sitede geçen harflere indirgenmiş.
Bilgisayarında o yazının yazı tipi olmayan kullanıcı da örnekleri görebilsin diye siteden yüklenir; ağ isteği dışarı gitmez.
  npm i @fontsource/noto-sans-{devanagari,bengali,gurmukhi,gujarati,oriya,telugu,kannada,malayalam,tamil,sinhala,ol-chiki,meetei-mayek,myanmar} @fontsource/noto-serif-tibetan @fontsource/noto-nastaliq-urdu
  pip install fonttools brotli
  python3 tools/build-script-fonts.py <node_modules>
Yeni bir örnek sözcük eklenince yeniden çalıştır (eksik harf kalırsa hata verir). css/fonts.css dosyasını da yazar."""
import sys, os, re, io, glob
from fontTools.ttLib import TTFont
from fontTools import subset
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
nm, out = sys.argv[1], os.path.join(ROOT, 'assets', 'fonts')
W = '500'
F = [  # (kısa ad, paket, alt küme adı, blok, unicode-range)
    ('deva', 'noto-sans-devanagari', 'devanagari', (0x900, 0x97f)), ('beng', 'noto-sans-bengali', 'bengali', (0x980, 0x9ff)),
    ('guru', 'noto-sans-gurmukhi', 'gurmukhi', (0xa00, 0xa7f)), ('gujr', 'noto-sans-gujarati', 'gujarati', (0xa80, 0xaff)),
    ('orya', 'noto-sans-oriya', 'oriya', (0xb00, 0xb7f)), ('taml', 'noto-sans-tamil', 'tamil', (0xb80, 0xbff)),
    ('telu', 'noto-sans-telugu', 'telugu', (0xc00, 0xc7f)), ('knda', 'noto-sans-kannada', 'kannada', (0xc80, 0xcff)),
    ('mlym', 'noto-sans-malayalam', 'malayalam', (0xd00, 0xd7f)), ('sinh', 'noto-sans-sinhala', 'sinhala', (0xd80, 0xdff)),
    ('tibt', 'noto-serif-tibetan', 'tibetan', (0xf00, 0xfff)), ('mymr', 'noto-sans-myanmar', 'myanmar', (0x1000, 0x109f)),
    ('olck', 'noto-sans-ol-chiki', 'ol-chiki', (0x1c50, 0x1c7f)), ('mtei', 'noto-sans-meetei-mayek', 'meetei-mayek', (0xabc0, 0xabff)),
    ('arab', 'noto-nastaliq-urdu', 'arabic', (0x600, 0x6ff))]
text = ''.join(open(p, encoding='utf8').read() for p in [f'{ROOT}/js/scripts-data.js', f'{ROOT}/js/scripts-bank.js', f'{ROOT}/js/view-alfabe.js', f'{ROOT}/js/play-as.js'])
text = re.sub(r'\\u([0-9a-fA-F]{4})', lambda m: chr(int(m[1], 16)), text)
css = ['/* css/fonts.css: tools/build-script-fonts.py üretir, elle değiştirme. Noto yazı tipleri, SIL Open Font License 1.1 (assets/fonts/OFL-Noto.txt) */']
total = 0
for key, pkg, sub, (a, b) in F:
    ch = sorted({ord(c) for c in text if a <= ord(c) <= b})
    if not ch: print(key, 'metinde yok'); continue
    src = f'{nm}/@fontsource/{pkg}/files/{pkg}-{sub}-{W}-normal.woff2'
    t = TTFont(src); cm = t.getBestCmap()
    miss = [hex(c) for c in ch if c not in cm]
    if miss: sys.exit(f'{key}: yazı tipinde olmayan harf {miss}')
    o = subset.Options(layout_features=['*'], hinting=False, notdef_outline=True, name_IDs=['*'], ignore_missing_glyphs=True)
    s = subset.Subsetter(o); s.populate(unicodes=ch + [0x20, 0x200c, 0x200d, 0x25cc]); s.subset(t)
    t.flavor = 'woff2'; p = f'{out}/noto-{key}.woff2'; t.save(p); n = os.path.getsize(p); total += n
    css.append(f'@font-face {{ font-family: "Atlas Noto"; font-style: normal; font-weight: 400 700; font-display: swap; src: url(../assets/fonts/noto-{key}.woff2) format("woff2"); unicode-range: U+{a:04X}-{b:04X}; }}')
    print(f'{key}: {len(ch)} harf, {n/1024:.1f} KB')
open(f'{ROOT}/css/fonts.css', 'w', encoding='utf8').write('\n'.join(css) + '\n')
lic = glob.glob(f'{nm}/@fontsource/noto-sans-devanagari/LICENSE*')
if lic: open(f'{out}/OFL-Noto.txt', 'w', encoding='utf8').write(open(lic[0], encoding='utf8').read())
print('toplam', round(total / 1024), 'KB')
