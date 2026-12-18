#!/usr/bin/env bash
# Puts the website together from _shared/. Run this after editing anything in
# there, then reload the page. What it does is described in _shared/build.py.
set -e
cd "$(dirname "$0")"

# python3 on macOS/Linux, plain python on Windows. Windows also ships a
# "python3" App Store stub that exits non-zero, so probe before trusting it.
for c in python3 python py; do
  if command -v "$c" >/dev/null 2>&1 && "$c" -c 'import sys; sys.exit(0 if sys.version_info[0]==3 else 1)' >/dev/null 2>&1; then
    exec "$c" -B _shared/build.py
  fi
done
echo "build.sh needs Python 3 on PATH" >&2; exit 1
