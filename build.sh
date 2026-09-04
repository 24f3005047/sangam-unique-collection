#!/usr/bin/env bash
# Injects _shared/catalog.js into every page that carries the /*__CATALOG__*/ marker.
# Run this after editing the catalogue, then reload the pages.
set -e
cd "$(dirname "$0")"

# python3 on macOS/Linux, plain python on Windows. Windows also ships a
# "python3" App Store stub that exits non-zero, so probe before trusting it.
PY=""
for c in python3 python py; do
  if command -v "$c" >/dev/null 2>&1 && "$c" -c 'import sys; sys.exit(0 if sys.version_info[0]==3 else 1)' >/dev/null 2>&1; then
    PY=$c; break
  fi
done
[ -n "$PY" ] || { echo "build.sh needs Python 3 on PATH" >&2; exit 1; }

"$PY" - <<'PY'
import pathlib
cat = pathlib.Path('_shared/catalog.js').read_text(encoding='utf8')
marker = '/*__CATALOG__*/'
HEAD = '/* ============================================================\n   SANGAM \u2014 SHARED CATALOGUE'
for f in ['index.html', 'shop.html', 'product.html', 'wholesale.html', 'about.html', 'size-guide.html']:
    p = pathlib.Path(f)
    src = p.read_text(encoding='utf8')
    if marker in src:
        p.write_text(src.replace(marker, cat), encoding='utf8')
        print('injected ->', f)
        continue
    # already built: replace the previously injected block
    start = src.find(HEAD)
    end   = src.find('const ALL_COLORS')
    if start > -1 and end > -1:
        end = src.find('\n', end) + 1
        p.write_text(src[:start] + cat + src[end:], encoding='utf8')
        print('updated  ->', f)
    else:
        print('SKIP     ->', f, '(no marker, no previous block)')
PY
