"""Checks internal links, #anchors and local assets in every page.
Run: python tools/check.py  (standard library only)"""
import re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
pages = {p.name: p.read_text(encoding='utf-8') for p in ROOT.glob('*.html')}
js = {p.name: p.read_text(encoding='utf-8') for p in (ROOT / 'assets/js').glob('*.js')}
css = {p.name: p.read_text(encoding='utf-8') for p in (ROOT / 'assets/css').glob('*.css')}

ids = {n: set(re.findall(r'\sid="([^"]+)"', h)) for n, h in pages.items()}
# Service sections are created by main.js from data.js
ids['services.html'] |= set(re.findall(r"^\s+id: '([\w-]+)'", js['data.js'], re.M))

errors, links = [], 0
for name, text in {**pages, **js}.items():
    for file, anchor in re.findall(r'''["'`]([\w-]+\.html)(?:#([\w-]+))?["'`]''', text):
        links += 1
        if file not in pages:
            errors.append(f'{name}: missing page {file}')
        elif anchor and anchor not in ids[file]:
            errors.append(f'{name}: missing anchor {file}#{anchor}')
    if name in pages:
        for anchor in re.findall(r'href="#([\w-]+)"', text):
            links += 1
            if anchor not in ids[name]:
                errors.append(f'{name}: missing anchor #{anchor}')

for name, text in {**pages, **js}.items():
    text = re.sub(r'/\*.*?\*/', '', text, flags=re.S)
    for asset in set(re.findall(r'assets/[\w./-]+\.(?:svg|png|jpe?g|webp|css|js|woff2)', text)):
        if not (ROOT / asset).exists():
            errors.append(f'{name}: missing file {asset}')
for name, text in css.items():
    for asset in set(re.findall(r"url\('\.\./([^']+)'\)", text)):
        if not (ROOT / 'assets' / asset).exists():
            errors.append(f'{name}: missing file assets/{asset}')

print(f'{len(pages)} pages, {links} links checked')
print('\n'.join(errors) if errors else 'All good')
sys.exit(bool(errors))
