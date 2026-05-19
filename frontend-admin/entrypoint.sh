#!/bin/sh
set -e

CONFIG_FILE="/usr/share/nginx/html/js/config.js"

if [ -z "$ZHIPU_API_KEY" ]; then
    echo "WARNING: ZHIPU_API_KEY is not set. The application will not function correctly."
fi

API_URL="${ZHIPU_API_URL:-https://open.bigmodel.cn/api/paas/v4/chat/completions}"

sed -i "s|__ZHIPU_API_KEY__|${ZHIPU_API_KEY}|g" "$CONFIG_FILE"
sed -i "s|__ZHIPU_API_URL__|${API_URL}|g" "$CONFIG_FILE"

echo "Configuration injected successfully."

exec "$@"
