#!/bin/bash
# Makes the folder and the zip file to put on cPanel. Run it from anywhere.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
site="$here/../.."
out="$here/package/mabdullah-website"

cd "$site"
NITRO_PRESET=node-server VERCEL= bun run build
(cd "$here/host" && npm ci --omit=dev --no-audit --no-fund)

rm -rf "$here/package"
mkdir -p "$out"
cp -r .output/server .output/public "$out/"
cp -r "$here/host" "$here/app.js" "$here/setup.js" "$here/package.json" \
  "$here/tables.sql" "$here/content.sql" "$out/"
# Only the combined country list is used.
rm -f "$out"/host/node_modules/@ip-location-db/asn-country-mmdb/asn-country-ipv?.mmdb
rm -rf "$out"/host/node_modules/{@types,undici-types,.bin}
# cPanel's Node.js tool refuses a node_modules folder next to app.js.
test ! -e "$out/node_modules"
(cd "$here/package" && zip -qr mabdullah-website.zip mabdullah-website)
du -sh "$out" "$here/package/mabdullah-website.zip"
