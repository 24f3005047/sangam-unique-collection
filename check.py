"""Quick checks before publishing. Run:  python check.py

Finds broken links, missing files, repeated ids, pages that need ./build.sh,
missing product link pages, and the placeholder photos still in use.
Exits with 1 if something is broken. Placeholders are only a reminder.
"""
import ast, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent
PAGES = ['index.html', 'shop.html', 'product.html', 'wholesale.html', 'about.html', 'size-guide.html']
read = lambda name: (ROOT / name).read_text(encoding='utf8')
html = {p: read(p) for p in PAGES + ['404.html']}
problems = []

for page, text in html.items():
    body = re.sub(r'<(script|style)\b.*?</\1>', '', text, flags=re.S)
    ids = re.findall(r'\sid="([^"]+)"', body)
    for i in sorted({i for i in ids if ids.count(i) > 1}):
        problems.append(f'{page}: id "{i}" is used more than once')
    for href in re.findall(r'(?:href|src)="([^"]+)"', body):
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
    for name, copy in re.findall(r'/\*<shared:([\w.-]+)>\*/\n(.*?)\n/\*</shared:\1>\*/', text, re.S):
        if copy != read(f'_shared/{name}').rstrip('\n'):
            problems.append(f'{page}: copy of {name} is out of date, run ./build.sh')

catalogue = read('_shared/catalog.js')
for page in PAGES:
    if catalogue.strip() not in html[page]:
        problems.append(f'{page}: catalogue is out of date, run ./build.sh')

rows = ast.literal_eval('[' + re.search(r'const RAW = \[\n(.*?)\n\];', catalogue, re.S)[1] + ']')
photos = ast.literal_eval('{' + re.search(r'const PHOTOS = \{(.*?)\n\};', catalogue, re.S)[1] + '}')
sold_out = ast.literal_eval('{' + re.search(r'const SOLD_OUT = \{(.*?)\n\};', catalogue, re.S)[1] + '}')
slugs = [re.sub(r'[^a-z0-9]+', '-', r[0].lower()).strip('-') for r in rows]
for slug in slugs:
    if slugs.count(slug) > 1:
        problems.append(f'two products share the name {slug}')
    if not (ROOT / 'p' / f'{slug}.html').exists():
        problems.append(f'p/{slug}.html is missing, run ./build.sh')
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
