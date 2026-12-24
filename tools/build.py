"""Makes the website: reads src/, writes public/, then runs the checks.

    python tools/build.py

Every folder in src/pages/ becomes one page: src/pages/browse/ -> public/browse.html.
The product page is made once for every sample style: public/zipper-hoodie.html.
A source file can contain these marks:
    {{browse.css}}           the file with that name in the same folder
    {{layout/header.html}}   a file from src/
    {{SITE_URL}}             a value from src/data/project.js
    {{P_NAME}}               a value of the style, on the product page

Photos in src/static/photos/ are made smaller on the way (needs Pillow:
python -m pip install pillow). Without it they are copied as they are.

Vercel runs this too, with --vercel, for every deployment. The pages then get the
address that Vercel gave the project instead of the one in src/data/project.js.
"""
import ast, hashlib, html, io, json, os, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC, PUBLIC, CACHE = ROOT / 'src', ROOT / 'public', ROOT / '.cache'
ON_VERCEL = '--vercel' in sys.argv                 # see buildCommand in vercel.json
sys.path.insert(0, str(ROOT / 'tools'))
from qr import qr_svg

try:
    import PIL
    from PIL import Image, ImageOps
except ImportError:
    Image = None

# joined in this order into assets/site.css and assets/site.js
STYLES = ['base.css', 'parts.css', 'ui.css']
SCRIPTS = ['data/project.js', 'scripts/lang.js', 'data/catalog.js', 'data/sizes.js', 'scripts/garments.js',
           'scripts/site.js', 'scripts/ui.js', 'scripts/picker.js', 'scripts/list.js', 'scripts/search.js']
NOT_IN_SITEMAP = ['product.html', 'list.html', 'poster.html', '404.html']
DEFAULT_PRODUCT = 'varsity-bomber-jacket'          # what product.html shows without ?p=
PHOTO_WIDTHS = {'': 1200, '-600': 600}             # each photo is made in these widths
PHOTO_TYPES = ('.jpg', '.jpeg')

# product.html?p=slug is an old address: go to the style's own page
REDIRECT = ("<script>(function(){var q=new URLSearchParams(location.search),s=q.get('p');"
            "if(/^[a-z0-9-]+$/.test(s||'')){q.delete('p');q=q.toString();"
            "location.replace(s+'.html'+(q?'?'+q:'')+location.hash)}})()</script>\n")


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


def details():
    """The values in src/data/project.js. On Vercel, SITE_URL is the address of the project there."""
    values = dict(re.findall(r"^const (\w+)\s*= '([^']*)'", read('data/project.js'), re.M))
    address = os.environ.get('VERCEL_PROJECT_PRODUCTION_URL')
    if ON_VERCEL and address:
        values['SITE_URL'] = 'https://' + address
    return values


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


# ---------------------------------------------------------------- the sample styles

def catalogue():
    """The data in src/data/catalog.js, as Python values."""
    text = read('data/catalog.js')
    part = lambda pattern: re.search(pattern, text, re.S)[1]
    return {
        'rows': ast.literal_eval('[' + part(r'const RAW = \[\n(.*?)\n\];') + ']'),
        'photos': ast.literal_eval('{' + part(r'const PHOTOS = \{(.*?)\n\};') + '}'),
        'pools': {k: ast.literal_eval(v) for k, v in re.findall(r'(\w+):\s*(\[.*?\])', part(r'const POOL = \{(.*?)\n\};'))},
        'cats': dict(re.findall(r"\{id:'(\w+)',\s*name:'([^']+)'", part(r'const CATS = \[(.*?)\];'))),
        'palette': {k: n for k, n in re.findall(r"(\w+):\['([^']+)','#\w+'\]", part(r'const PALETTE = \{(.*?)\};'))},
        'sizes': {k: ast.literal_eval(v) for k, v in re.findall(r'const (TOP_SIZES|BOTTOM_SIZES|BOTTOM_CATS)\s*=\s*(\[.*?\]);', text)},
    }


def slug(name):
    return re.sub(r'[^a-z0-9]+', '-', name.lower()).strip('-')


def products(data):
    """Every style, worked out the same way catalog.js does it in the browser."""
    out = []
    for i, (name, cat, fabric, pool_index, colours) in enumerate(data['rows']):
        s, pool = slug(name), data['pools'][cat]
        own = data['photos'].get(s, {})
        out.append({
            'slug': s, 'name': name, 'cat': cat, 'cat_name': data['cats'][cat], 'fabric': fabric, 'own': own,
            'gallery': list(own.values()) or [pool[pool_index], *[p for j, p in enumerate(pool) if j != pool_index]][:4],
            'colours': [data['palette'][k] for k in colours.split(',')],
            'sizes': data['sizes']['BOTTOM_SIZES' if cat in data['sizes']['BOTTOM_CATS'] else 'TOP_SIZES'],
        })
    return out


def js_photo(photo, width=None):
    """The address that U(photo, width) in catalog.js gives, so the browser never loads a photo twice."""
    if '/' in photo:
        if width and width <= 600 and re.search(r'\.jpe?g$', photo, re.I):
            return re.sub(r'(\.jpe?g)$', r'-600\1', photo, flags=re.I)
        return photo
    return f'https://images.unsplash.com/photo-{photo}?auto=format&fit=crop&w={width or 700}&q=65'


def product_values(p, site, generic=False):
    """What the marks on the product page become for one style."""
    e = html.escape
    url = f'{site}/{p["slug"]}.html'
    desc = (f'{p["name"]}, {p["fabric"]}. Colours: {", ".join(p["colours"])}. Sizes {p["sizes"][0]} to '
            f'{p["sizes"][-1]}. A sample style in a personal web project, not for sale.')
    crumbs = [('Home', f'{site}/'), ('Browse', f'{site}/browse.html'), (p['cat_name'], f'{site}/browse.html?cats={p["cat"]}'), (p['name'], url)]
    ld = {'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [
        {'@type': 'ListItem', 'position': i + 1, 'name': n, 'item': u} for i, (n, u) in enumerate(crumbs)]}
    return {
        'P_SLUG': '' if generic else p['slug'], 'P_NAME': e(p['name']), 'P_CAT': p['cat'], 'P_CATNAME': e(p['cat_name']),
        'P_FABRIC': e(p['fabric']), 'P_DESC': e(desc), 'P_URL': url, 'PAGE_URL': url,
        'P_IMG': e(js_photo(p['gallery'][0], 1000)), 'P_SHARE_IMG': e(share_photo(p['gallery'][0], site)),
        'P_LD': json.dumps(ld, ensure_ascii=False).replace('</', '<\\/'),
        'P_ROBOTS': '<meta name="robots" content="noindex">\n',       # samples should not turn up in searches for real clothes
        'P_REDIRECT': REDIRECT if generic else '',
    }


def share_photo(photo, site):
    """A photo for link previews: square from Unsplash, or our own at full size."""
    return f'{site}/{photo}' if '/' in photo else f'https://images.unsplash.com/photo-{photo}?auto=format&fit=crop&w=800&h=800&q=75'


def link_page(title, text, photo, target):
    """A tiny page that gives a chat the photo of one colour, then opens the style."""
    e = html.escape
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>{e(title)}</title>
<meta property="og:type" content="website">
<meta property="og:site_name" content="Sangam Unique Collection">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(text)}">
<meta property="og:image" content="{e(photo)}">
<meta name="twitter:card" content="summary_large_image">
<script>location.replace('{target}' + location.search.replace(/^\\?/, '{"&" if "?" in target else "?"}').replace(/^[&?]$/, ''));</script>
</head>
<body><p><a href="{e(target)}">See {e(title)}</a></p></body>
</html>
'''


# ---------------------------------------------------------------- photos

def shrink(data, width):
    """A photo made ready for the web: turned the right way up, at most `width`
    pixels wide, saved as a plain JPG. What the phone stored in it (the place it
    was taken, the time, the camera) is left out."""
    if Image is None:
        return data
    key = hashlib.sha1(data + f'{width} q80 v1 {PIL.__version__}'.encode()).hexdigest()
    kept = CACHE / 'photos' / key
    if kept.exists():
        return kept.read_bytes()
    with Image.open(io.BytesIO(data)) as im:
        im.draft('RGB', (width, width))                 # read only as much detail as needed: much faster
        im = ImageOps.exif_transpose(im).convert('RGB')
        if im.width > width:
            im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
        out = io.BytesIO()
        im.save(out, 'JPEG', quality=80, optimize=True, progressive=True)
    kept.parent.mkdir(parents=True, exist_ok=True)
    kept.write_bytes(out.getvalue())
    return out.getvalue()


def static_files():
    """src/static/ as it goes online, with the photos made smaller."""
    out = {}
    for file in sorted((SRC / 'static').rglob('*')):
        if not file.is_file():
            continue
        path = file.relative_to(SRC / 'static').as_posix()
        if path.startswith('photos/') and file.suffix.lower() in PHOTO_TYPES:
            data = file.read_bytes()
            for suffix, width in PHOTO_WIDTHS.items():
                small = re.sub(r'(\.\w+)$', suffix + r'\1', path)
                if Image is None and ON_VERCEL:              # Vercel has no Pillow: use the copies made on your computer
                    if not (PUBLIC / small).is_file():
                        sys.exit(f'{path} was not made small yet. Run python tools/build.py on your computer and push again.')
                    out[small] = (PUBLIC / small).read_bytes()
                else:
                    out[small] = shrink(data, width)
        else:
            out[path] = file.read_bytes()
    return out


# ---------------------------------------------------------------- the website

def outputs():
    """Everything public/ should contain: {path: bytes}."""
    values = details()
    site = values['SITE_URL'] = values['SITE_URL'].rstrip('/')
    values['SITE_HOST'] = re.sub(r'^https?://', '', site)
    values['QR_SITE'] = qr_svg(site + '/', 'QR code that opens the website')
    values['CREDIT'] = html.escape(f'© 2026 {values["MADE_BY"]}, a personal web project' if values['MADE_BY'] else 'A personal web project, 2026')

    out = static_files()
    out['robots.txt'] = fill(read('static/robots.txt'), values, SRC / 'static')

    # ---------- shared styles and scripts ----------
    hindi = fill(read('data/hindi.js'), values, SRC / 'data')
    css = bundle(f'styles/{f}' for f in STYLES)
    js = bundle(SCRIPTS).replace('assets/hi.js', 'assets/hi.js?v=' + version(hindi))
    js = re.sub(r"^(const SITE_URL\s*= )'[^']*'", lambda m: f"{m[1]}'{site}'", js, flags=re.M)
    out |= {'assets/hi.js': hindi, 'assets/site.css': css, 'assets/site.js': js}

    def page(folder, name, extra):
        text = fill((folder / f'{folder.name}.html').read_text(encoding='utf8'), values | extra, folder)
        text = text.replace('assets/site.css"', f'assets/site.css?v={version(css)}"')
        out[name] = text.replace('assets/site.js"', f'assets/site.js?v={version(js)}"')

    data = catalogue()
    items = products(data)
    pages = sorted(f'{f.name}.html' for f in (SRC / 'pages').iterdir())
    taken = set(pages) | set(out) | {'p.html', 'assets.html', 'photos.html', 'sitemap.html'}
    for p in items:
        if f'{p["slug"]}.html' in taken:
            sys.exit(f'The style "{p["name"]}" would get the address {p["slug"]}.html, which is already used. Rename it.')

    # ---------- pages, and one page per style ----------
    for folder in sorted((SRC / 'pages').iterdir()):
        name = f'{folder.name}.html'
        if folder.name == 'product':
            default = next(p for p in items if p['slug'] == DEFAULT_PRODUCT) if any(p['slug'] == DEFAULT_PRODUCT for p in items) else items[0]
            page(folder, name, product_values(default, site, generic=True))
            for p in items:
                page(folder, f'{p["slug"]}.html', product_values(p, site))
        else:
            page(folder, name, {'PAGE_URL': f'{site}/{"" if name == "index.html" else name}'})
    listed = ['index.html', *sorted(p for p in pages if p not in ['index.html', *NOT_IN_SITEMAP])]

    # ---------- link pages: the photo of one colour in chat previews ----------
    for p in items:
        text = f'{p["fabric"]}. A sample style in a personal web project.'
        out[f'p/{p["slug"]}.html'] = link_page(p['name'], text, share_photo(p['gallery'][0], site), f'../{p["slug"]}.html')
        for colour, photo in p['own'].items():
            out[f'p/{p["slug"]}--{colour}.html'] = link_page(p['name'], text, share_photo(photo, site), f'../{p["slug"]}.html?c={colour}')

    # ---------- sitemap, with the Hindi address of every page; the samples are left out ----------
    urls = ['' if p == 'index.html' else p for p in listed]
    def entry(u):
        en, hi = f'{site}/{u}', f'{site}/{u}?lang=hi'
        alt = (f'<xhtml:link rel="alternate" hreflang="en" href="{en}"/><xhtml:link rel="alternate" hreflang="hi" href="{hi}"/>'
               f'<xhtml:link rel="alternate" hreflang="x-default" href="{en}"/>')
        return f'  <url><loc>{en}</loc>{alt}</url>\n  <url><loc>{hi}</loc>{alt}</url>\n'
    out['sitemap.xml'] = ('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" '
                          'xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + ''.join(entry(u) for u in urls) + '</urlset>\n')
    return {path: t.encode('utf8') if isinstance(t, str) else t for path, t in out.items()}


def main():
    out, written = outputs(), 0
    for old in [*(PUBLIC / 'p').glob('*.html'), *PUBLIC.glob('*.html'), *(PUBLIC / 'photos').rglob('*')]:
        if old.is_file() and old.relative_to(PUBLIC).as_posix() not in out:
            old.unlink()                                  # its style, page or photo is gone
    for path, data in out.items():
        file = PUBLIC / path
        if not file.exists() or file.read_bytes() != data:
            file.parent.mkdir(parents=True, exist_ok=True)
            file.write_bytes(data)
            written += 1
    print(f'public/ is ready: {len(out)} files, {written} changed' + (f', for {details()["SITE_URL"]}' if ON_VERCEL else ''))
    return out


if __name__ == '__main__':
    sys.dont_write_bytecode = True
    import check
    sys.exit(check.main(main()))
