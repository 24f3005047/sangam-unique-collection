"""Looks for mistakes before publishing. tools/build.py runs it by itself.

    python tools/check.py

Finds broken links, missing files, repeated ids, a public/ that is out of date,
and the sample photos still in use. Exits with 1 if something is broken.
"""
import json, re, sys

sys.dont_write_bytecode = True
import build


def find_problems(out, data):
    problems = []
    text = {p: t.decode('utf8') for p, t in out.items() if p.endswith(('.html', '.css', '.webmanifest'))}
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
            elif anchor and path in pages and path != 'shop.html' and f'id="{anchor}"' not in pages[path]:
                problems.append(f'{page}: link to missing section {href}')
        for image in re.findall(r'<meta property="og:image" content="https?://[^/]+/([^"]+)"', source):
            if image not in out:
                problems.append(f'{page}: share image {image} is missing')

    for font in re.findall(r'url\((fonts/[^)]+)\)', text['assets/site.css']):
        if f'assets/{font}' not in out:
            problems.append(f'assets/{font} is missing')
    for icon in json.loads(text['manifest.webmanifest'])['icons']:
        if icon['src'] not in out:
            problems.append(f"manifest: icon {icon['src']} is missing")

    slugs = [build.slug(r[0]) for r in data['rows']]
    for slug in sorted({s for s in slugs if slugs.count(s) > 1}):
        problems.append(f'two products share the name {slug}')
    for slug in [*data['photos'], *data['sold_out']]:
        if slug not in slugs:
            problems.append(f'PHOTOS or SOLD_OUT names an unknown product: {slug}')
    for slug, colours in data['photos'].items():
        for photo in colours.values():
            if '/' in photo and photo not in out:
                problems.append(f'{slug}: photo src/static/{photo} is missing')

    for path, content in out.items():
        file = build.PUBLIC / path
        if not file.exists() or file.read_bytes() != content:
            problems.append(f'public/{path} is out of date, run: python tools/build.py')
    for file in build.PUBLIC.rglob('*'):
        path = file.relative_to(build.PUBLIC).as_posix()
        if file.is_file() and path not in out:
            problems.append(f'public/{path} does not come from src/. Move it to src/static/ or delete it')
    return problems


def main():
    data = build.catalogue()
    problems = find_problems(build.outputs(), data)
    count = len(data['rows'])
    print(f"{count} products, {count - len(data['photos'])} still using stock photos")
    print('\n'.join(f'PROBLEM  {p}' for p in problems) or 'No problems found')
    return bool(problems)


if __name__ == '__main__':
    sys.exit(main())
