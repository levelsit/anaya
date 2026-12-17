#!/usr/bin/env bash
# Rebuilds the inner pages (services, programs, careers, blogs, contact, FAQs...) from site/
# and copies them to the repo root. The homepage (index.html + images/) is hand-built and is never overwritten.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
cd "$ROOT/site"
npm ci
# BASE_PATH: the folder the site is served from. Default /anaya (GitHub Pages: levelsit.github.io/anaya/).
# For a custom domain run: BASE_PATH= ./build.sh  (and change the homepage links from /anaya/... to /...).
# No backend: data-driven lists (blogs, careers, program categories) build empty.
NEXT_PUBLIC_BASE_PATH="${BASE_PATH-/anaya}" API_INTERNAL_URL=http://127.0.0.1:9 NEXT_PUBLIC_API_URL=http://127.0.0.1:9 NEXT_TELEMETRY_DISABLED=1 npx next build
cd "$ROOT"
cp index.html /tmp/anaya-home.html
rm -rf _next _not-found 404 blogs careers contact-us faqs how-it-works privacy-policy programs refer-now services
cp -r site/out/. .
cp /tmp/anaya-home.html index.html
rm -f index.txt __next.*.txt
touch .nojekyll
echo "Done. Inner pages rebuilt; homepage left as is."
