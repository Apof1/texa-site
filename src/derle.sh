#!/bin/sh
# Builds ../site.js. Needs: npm i three@0.188 esbuild, with NODE_PATH pointing at that node_modules.
cd "$(dirname "$0")" && "$NODE_PATH/.bin/esbuild" ana.js --bundle --minify --format=iife --target=es2022 --charset=utf8 --legal-comments=eof --outfile=../site.js
