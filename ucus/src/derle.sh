#!/bin/sh
# Builds ../site.js. Needs: npm i three@0.188 esbuild, with NODE_PATH pointing at that node_modules.
cd "$(dirname "$0")" && "$NODE_PATH/.bin/esbuild" ana.js --bundle --minify --format=iife --target=es2022 --charset=utf8 --legal-comments=eof --outfile=../site.js
# Cloudflare keeps js/css for 4 hours, so index.html asks for them by content hash.
cd .. && for f in site.js stil.css; do h=$(sha1sum $f | cut -c1-8); sed -i -E "s#\"$f(\?v=[0-9a-f]+)?\"#\"$f?v=$h\"#" index.html; done
