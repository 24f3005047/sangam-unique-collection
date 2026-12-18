"""Makes the website: reads src/, writes public/, then runs the checks.

    python tools/build.py

Every folder in src/pages/ becomes one page: src/pages/shop/ -> public/shop.html.
A source file can contain these marks:
    {{shop.css}}             the file with that name in the same folder
    {{layout/header.html}}   a file from src/
    {{WA_NUMBER}}            a value from src/data/business.js
"""
import ast, hashlib, html, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC, PUBLIC = ROOT / 'src', ROOT / 'public'

# joined in this order into assets/site.css and assets/site.js
STYLES = ['base.css', 'parts.css', 'ui.css']
SCRIPTS = ['data/business.js', 'scripts/lang.js', 'data/catalog.js', 'data/sizes.js', 'scripts/garments.js',
           'scripts/site.js', 'scripts/ui.js', 'scripts/enquiry.js', 'scripts/list.js', 'scripts/search.js']
NOT_IN_SITEMAP = ['product.html', 'list.html', '404.html']


def read(path):
    return (SRC / path).read_text(encoding='utf8')


def slim(text):
    """Drop notes that fill whole lines, and the spaces in front of each line."""
    text = re.sub(r'^[ \t]*/\*.*?\*/[ \t]*\n', '', text, flags=re.S | re.M)
    return '\n'.join(l.strip() for l in text.split('\n') if l.strip())


def bundle(files):
    return '/* made by tools/build.py from src/, do not edit */\n' + '\n'.join(slim(read(f)) for f in files) + '\n'


def version(text):
    """Changes whenever the file changes, so browsers never use an old copy."""
    return hashlib.sha1(text.encode()).hexdigest()[:8]


def business():
    return dict(re.findall(r"^const (\w+)\s*= '([^']*)'", read('data/business.js'), re.M))


def fill(text, values, folder):
    """Replace the {{marks}} in a source file."""
    def mark(m):
        name = m[1]
        if name in values:
            return values[name]
        file = folder / name if '/' not in name else SRC / name
        if not file.is_file():
            sys.exit(f'{folder.relative_to(ROOT)}: no such file or value {m[0]}')
        part = file.read_text(encoding='utf8').rstrip('\n')
        return fill(slim(part) if name == 'layout/theme.js' else part, values, file.parent)
    return re.sub(r'\{\{([\w./-]+)\}\}', mark, text)


def catalogue():
    """The product data in src/data/catalog.js, as Python values."""
    text = read('data/catalog.js')
    part = lambda pattern: re.search(pattern, text, re.S)[1]
    return {
        'rows': ast.literal_eval('[' + part(r'const RAW = \[\n(.*?)\n\];') + ']'),
        'photos': ast.literal_eval('{' + part(r'const PHOTOS = \{(.*?)\n\};') + '}'),
        'sold_out': ast.literal_eval('{' + part(r'const SOLD_OUT = \{(.*?)\n\};') + '}'),
        'pools': {k: ast.literal_eval(v) for k, v in re.findall(r'(\w+):\s*(\[.*?\])', part(r'const POOL = \{(.*?)\n\};'))},
    }


def slug(name):
    return re.sub(r'[^a-z0-9]+', '-', name.lower()).strip('-')


def link_page(title, text, photo, target):
    """A tiny page that gives WhatsApp the product photo, then opens the product."""
    e = html.escape
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(title)}</title>
<meta property="og:type" content="website">
<meta property="og:site_name" content="Sangam Unique Collection">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(text)}">
<meta property="og:image" content="{e(photo)}">
<meta name="twitter:card" content="summary_large_image">
<script>location.replace('{target}');</script>
</head>
<body><p><a href="{e(target)}">See {e(title)}</a></p></body>
</html>
'''


def outputs():
    """Everything public/ should contain: {path: bytes}."""
    values, out = business(), {}
    site = values['SITE_URL'] = values['SITE_URL'].rstrip('/')

    # ---------- files used as they are ----------
    for file in sorted((SRC / 'static').rglob('*')):
        if file.is_file():
            out[file.relative_to(SRC / 'static').as_posix()] = file.read_bytes()
    out['robots.txt'] = fill(read('static/robots.txt'), values, SRC / 'static')

    # ---------- shared styles and scripts ----------
    hindi = fill(read('data/hindi.js'), values, SRC / 'data')
    css = bundle(f'styles/{f}' for f in STYLES)
    js = bundle(SCRIPTS).replace('assets/hi.js', 'assets/hi.js?v=' + version(hindi))
    out |= {'assets/hi.js': hindi, 'assets/site.css': css, 'assets/site.js': js}

    # ---------- pages ----------
    for folder in sorted((SRC / 'pages').iterdir()):
        page = f'{folder.name}.html'
        text = fill((folder / page).read_text(encoding='utf8'), values, folder)
        text = text.replace('assets/site.css"', f'assets/site.css?v={version(css)}"')
        out[page] = text.replace('assets/site.js"', f'assets/site.js?v={version(js)}"')
    listed = ['index.html', *sorted(p for p in out if p.endswith('.html') and p not in ['index.html', *NOT_IN_SITEMAP])]

    # ---------- one link page per product, and one per photographed colour ----------
    data = catalogue()
    photo_url = lambda p: f'{site}/{p}' if '/' in p else f'https://images.unsplash.com/photo-{p}?auto=format&fit=crop&w=800&h=800&q=75'
    products = []
    for name, cat, fabric, moq, pool_index, *_ in data['rows']:
        s = slug(name)
        products.append(s)
        own = data['photos'].get(s, {})
        text = f'{fabric}. Wholesale minimum {moq} pieces. Ask us for the rate.'
        target = f'../product.html?p={s}'
        out[f'p/{s}.html'] = link_page(name, text, photo_url(next(iter(own.values()), data['pools'][cat][pool_index])), target)
        for colour, photo in own.items():
            out[f'p/{s}--{colour}.html'] = link_page(name, text, photo_url(photo), f'{target}&c={colour}')

    urls = ['' if p == 'index.html' else p for p in listed] + [f'product.html?p={s}' for s in products]
    out['sitemap.xml'] = ('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
                          + ''.join(f'  <url><loc>{site}/{u}</loc></url>\n' for u in urls) + '</urlset>\n')
    return {path: t.encode('utf8') if isinstance(t, str) else t for path, t in out.items()}


def main():
    out, written = outputs(), 0
    for old in (PUBLIC / 'p').glob('*.html'):
        if f'p/{old.name}' not in out:
            old.unlink()                                  # its product is gone
    for path, data in out.items():
        file = PUBLIC / path
        if not file.exists() or file.read_bytes() != data:
            file.parent.mkdir(parents=True, exist_ok=True)
            file.write_bytes(data)
            written += 1
    print(f'public/ is ready: {len(out)} files, {written} changed')


if __name__ == '__main__':
    sys.dont_write_bytecode = True
    import check
    main()
    sys.exit(check.main())
