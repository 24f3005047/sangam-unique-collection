"""Looks for mistakes before publishing. tools/build.py runs it by itself.

    python tools/check.py

Finds broken links, missing files, repeated ids, a public/ that is out of date
and photos that will not show. It also keeps the project what it is, a personal
one: no phone number, no chat with a shop and no prices on any page. Exits with 1
if something is broken. Notes are only reminders.
"""
import json, re, sys

sys.dont_write_bytecode = True
import build

PHOTO_NOTE_KB = 350          # a photo bigger than this makes pages slow on a phone
NOT_A_SHOP = {               # what a personal, non-commercial project does not have
    r'href="tel:': 'a phone link',
    r'wa\.me/\d': 'a chat with a fixed number (share links use wa.me/?text=)',
    r'href="mailto:': 'an email link',
    r'(?:₹|\bRs\.?)\s?\d': 'a price',
    r'"@type":\s*"(?:\w*Store|LocalBusiness|Offer|Product)"': 'business or product data for search engines',
}


def find_problems(out, data, site):
    problems, notes = [], []
    text = {p: t.decode('utf8') for p, t in out.items() if p.endswith(('.html', '.css', '.js', '.webmanifest'))}
    for page, source in text.items():
        for pattern, what in NOT_A_SHOP.items():
            if re.search(pattern, source):
                problems.append(f'{page}: has {what}. This is a personal project, see README.md')
    pages = {p: t for p, t in text.items() if p.endswith('.html') and '/' not in p}

    for page, source in pages.items():
        body = re.sub(r'<(script|style)\b.*?</\1>', '', source, flags=re.S)
        ids = re.findall(r'\sid="([^"]+)"', body)
        for i in sorted({i for i in ids if ids.count(i) > 1}):
            problems.append(f'{page}: id "{i}" is used more than once')
        for href in re.findall(r'\s(?:href|src)="([^"]+)"', body):
            if re.match(r'(https?:|tel:|mailto:|data:)', href):
                continue
            path, _, anchor = href.partition('#')
            path = path.split('?')[0].lstrip('/') or (page if href[0] in '#?' else 'index.html')
            if path not in out:
                problems.append(f'{page}: link to missing file {href}')
            elif anchor and path in pages and path != 'browse.html' and f'id="{anchor}"' not in pages[path]:
                problems.append(f'{page}: link to missing section {href}')
        for image in re.findall(r'<meta property="og:image" content="' + re.escape(site) + r'/([^"]+)"', source):
            if image not in out:
                problems.append(f'{page}: share image {image} is missing')
        if '{{' in source:
            problems.append(f'{page}: a {{{{mark}}}} was left in the page')

    for font in re.findall(r'url\((fonts/[^)]+)\)', text['assets/site.css']):
        if f'assets/{font}' not in out:
            problems.append(f'assets/{font} is missing')
    for icon in json.loads(text['manifest.webmanifest'])['icons']:
        if icon['src'] not in out:
            problems.append(f"manifest: icon {icon['src']} is missing")

    slugs = [build.slug(r[0]) for r in data['rows']]
    for slug in sorted({s for s in slugs if slugs.count(s) > 1}):
        problems.append(f'two styles share the name {slug}')
    for slug in data['photos']:
        if slug not in slugs:
            problems.append(f'PHOTOS names an unknown style: {slug}')
    for slug, colours in data['photos'].items():
        for photo in colours.values():
            if '/' in photo and photo not in out:
                problems.append(f'{slug}: photo src/static/{photo} is missing')

    # ---------- photos ----------
    photos = sorted(p for p in out if p.startswith('photos/'))
    for path in photos:
        kind = path.rsplit('.', 1)[-1].lower()
        if kind in ('heic', 'heif'):
            problems.append(f'{path}: browsers cannot show HEIC photos. Save it as JPG on the phone or computer')
        elif kind not in ('jpg', 'jpeg'):
            notes.append(f'{path}: saved as {kind.upper()}. JPG files are made smaller by the build, this one is not')
        if re.search(r'-600\.jpe?g$', path, re.I) and path.replace('-600', '') not in out:
            problems.append(f'{path}: names ending in -600 are used by the build. Rename the photo')
        if len(out[path]) > PHOTO_NOTE_KB * 1024:
            notes.append(f'{path} is {len(out[path]) // 1024} KB. Pages load faster with photos under {PHOTO_NOTE_KB} KB')
    if photos and build.Image is None and not build.ON_VERCEL:
        notes.append('Photos were copied at full size. To make them small, run: python -m pip install pillow')

    for path, content in out.items():
        file = build.PUBLIC / path
        if not file.exists() or file.read_bytes() != content:
            problems.append(f'public/{path} is out of date, run: python tools/build.py')
    for file in build.PUBLIC.rglob('*'):
        path = file.relative_to(build.PUBLIC).as_posix()
        if file.is_file() and path not in out:
            problems.append(f'public/{path} does not come from src/. Move it to src/static/ or delete it')
    return problems, notes


def main(out=None):
    data = build.catalogue()
    site = build.details()['SITE_URL'].rstrip('/')
    problems, notes = find_problems(out or build.outputs(), data, site)
    count = len(data['rows'])
    print(f"{count} sample styles, {len(data['photos'])} with your own photos")
    print('\n'.join([*(f'NOTE     {n}' for n in notes), *(f'PROBLEM  {p}' for p in problems)]) or 'No problems found')
    return bool(problems)


if __name__ == '__main__':
    sys.exit(main())
