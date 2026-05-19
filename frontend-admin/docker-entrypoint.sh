#!/bin/sh
set -e

FILE="/usr/share/nginx/html/env.js"
TMP="/tmp/env.js.tmp"

envsubst '${VITE_ZHIPU_API_KEY}' < "$FILE" > "$TMP"
mv "$TMP" "$FILE"

nginx -g "daemon off;"
