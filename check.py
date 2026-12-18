"""Quick checks before publishing. Run:  python check.py

Finds broken links, missing files, repeated ids, files that need ./build.sh,
and the placeholder photos still in use.
Exits with 1 if something is broken. Placeholders are only a reminder.
"""
import ast, json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT / '_shared'))
sys.dont_write_bytecode = True
from build import PAGES, changed, outputs, read

html = {p: read(p) for p in PAGES + ['404.html']}
problems = []

for page, text in html.items():
    body = re.sub(r'<(script|style)\b.*?</\1>', '', text, flags=re.S)
    ids = re.findall(r'\sid="([^"]+)"', body)
    for i in sorted({i for i in ids if ids.count(i) > 1}):
        problems.append(f'{page}: id "{i}" is used more than once')
    for href in re.findall(r'\s(?:href|src)="([^"]+)"', body):
        if re.match(r'(https?:|tel:|mailto:|data:)', href):
            continue
        path, _, anchor = href.partition('#')
        path = path.split('?')[0].lstrip('/') or (page if href[0] in '#?' else 'index.html')
        if not (ROOT / path).exists():
            problems.append(f'{page}: link to missing file {href}')
        elif anchor and path in html and path != 'shop.html' and f'id="{anchor}"' not in html[path]:
            problems.append(f'{page}: link to missing section {href}')
    for image in re.findall(r'<meta property="og:image" content="https?://[^/]+/([^"]+)"', text):
        if not (ROOT / image).exists():
            problems.append(f'{page}: share image {image} is missing')
    if page in PAGES and text.count('<!--<shared:') != 3:
        problems.append(f'{page}: the shared head, header or footer block is missing')

made = outputs()
for path, text in made.items():
    if changed(path, text):
        problems.append(f'{path}: out of date, run ./build.sh')
for old in (ROOT / 'p').glob('*.html'):
    if f'p/{old.name}' not in made:
        problems.append(f'p/{old.name}: its product is gone, run ./build.sh')
for font in re.findall(r'url\((fonts/[^)]+)\)', made['assets/site.css']):
    if not (ROOT / 'assets' / font).exists():
        problems.append(f'assets/{font} is missing')
for i in json.loads(read('manifest.webmanifest'))['icons']:
    if not (ROOT / i['src']).exists():
        problems.append(f"manifest: icon {i['src']} is missing")

catalogue = read('_shared/catalog.js')
rows = ast.literal_eval('[' + re.search(r'const RAW = \[\n(.*?)\n\];', catalogue, re.S)[1] + ']')
photos = ast.literal_eval('{' + re.search(r'const PHOTOS = \{(.*?)\n\};', catalogue, re.S)[1] + '}')
sold_out = ast.literal_eval('{' + re.search(r'const SOLD_OUT = \{(.*?)\n\};', catalogue, re.S)[1] + '}')
slugs = [re.sub(r'[^a-z0-9]+', '-', r[0].lower()).strip('-') for r in rows]
for slug in slugs:
    if slugs.count(slug) > 1:
        problems.append(f'two products share the name {slug}')
for slug in [*photos, *sold_out]:
    if slug not in slugs:
        problems.append(f'PHOTOS or SOLD_OUT names an unknown product: {slug}')
for slug, colours in photos.items():
    for photo in colours.values():
        if '/' in photo and not (ROOT / photo).exists():
            problems.append(f'{slug}: photo {photo} is missing')

print(f'{len(rows)} products, {len(rows) - len(photos)} still using stock photos')
print('\n'.join(f'PROBLEM  {p}' for p in problems) or 'No problems found')
sys.exit(bool(problems))
