#!/bin/bash

ENV_JS="/usr/share/nginx/html/js/env.js"

echo "window.__ENV__ = {" > "$ENV_JS"

if [ -n "$API_KEY" ]; then
    echo "    API_KEY: \"$API_KEY\"," >> "$ENV_JS"
fi

if [ -n "$API_URL" ]; then
    echo "    API_URL: \"$API_URL\"," >> "$ENV_JS"
fi

echo "};" >> "$ENV_JS"

echo "Generated env.js with environment variables."

exec "$@"
