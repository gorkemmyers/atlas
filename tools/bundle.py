#!/usr/bin/env python3
"""Tek dosyalık çevrimdışı sürüm: index.html + css + js + yazı tipleri + kabartma görselleri → dist/vietnam-atlas.html (yaklaşık 10 MB).
Çift tıkla açılır, sunucu gerekmez; yalnız Wikimedia fotoğrafları internet ister. dist/ depoya girmez (.gitignore), gerektikçe üretilir.
Kullanım:  python3 tools/bundle.py"""
import base64, json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MIME = {".webp": "image/webp", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png"}


def read(rel):
    return (ROOT / rel).read_text(encoding="utf-8")


def uri(rel):
    return f"data:{MIME[Path(rel).suffix]};base64," + base64.b64encode((ROOT / rel).read_bytes()).decode()


def main():
    html = read("index.html")
    css = "\n".join(read(x) for x in re.findall(r'<link rel="stylesheet" href="(css/[^"?]+)', html))
    css = re.sub(r"url\(\.\./(assets/[^)]+)\)", lambda m: f"url({uri(m.group(1))})", css)
    scripts = re.findall(r'<script src="(js/[^"?]+)[^"]*"></script>', html)
    if not scripts:
        print("index.html içinde betik bulunamadı", file=sys.stderr)
        return 1
    scripts = [f"js/{x}" for x in re.findall(r"'((?:geo|world-geo|routes-|places-)[\w-]*\.js)'", read("js/lazy.js"))] + scripts    # harita verisi önce: lazy.js bir şey indirmez
    assets = {p.relative_to(ROOT).as_posix(): uri(p.relative_to(ROOT).as_posix()) for p in sorted((ROOT / "assets" / "relief").glob("*.webp"))}
    # </script> dizisi satır içi betiği erken bitirmesin
    js = "\n".join(f"/* {x} */\n" + read(x).replace("</script", "<\\/script") for x in scripts)
    title = re.search(r"<title>(.*?)</title>", html, re.S).group(1).strip()
    out = f"""<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<link rel="icon" href="{uri('favicon.svg')}">
<style>
{css}
</style>
</head>
<body>
<div class="app" id="app"></div>
<noscript><p style="padding:24px;font:16px system-ui">Atlas çalışmak için JavaScript gerektirir.</p></noscript>
<script>window.ATLAS_ASSETS = {json.dumps(assets)};</script>
<script>
{js}
</script>
</body>
</html>
"""
    dist = ROOT / "dist"
    dist.mkdir(exist_ok=True)
    (dist / "vietnam-atlas.html").write_text(out, encoding="utf-8")
    print(f"dist/vietnam-atlas.html: {(dist / 'vietnam-atlas.html').stat().st_size / 1048576:.1f} MB")
    return 0


if __name__ == "__main__":
    sys.exit(main())
