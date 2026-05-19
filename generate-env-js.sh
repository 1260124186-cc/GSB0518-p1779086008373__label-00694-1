#!/bin/bash

ENV_FILE=".env"
OUTPUT_FILE="frontend-admin/src/js/env.js"

if [ ! -f "$ENV_FILE" ]; then
    echo "Error: $ENV_FILE not found. Please copy .env.example to .env and fill in your values."
    exit 1
fi

echo "window.__ENV__ = {" > "$OUTPUT_FILE"

while IFS='=' read -r key value || [ -n "$key" ]; do
    [[ "$key" =~ ^#.*$ ]] && continue
    [[ -z "$key" ]] && continue
    value="${value%\"}"
    value="${value#\"}"
    echo "    $key: \"$value\"," >> "$OUTPUT_FILE"
done < "$ENV_FILE"

echo "};" >> "$OUTPUT_FILE"

echo "Generated $OUTPUT_FILE successfully."
