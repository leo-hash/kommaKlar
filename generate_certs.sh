#!/usr/bin/env bash

set -e

OUTPUT_DIR_FRONTEND="./kommaKlarFrontend/ssl"
OUTPUT_DIR_BACKEND="./kommaKlarBackend/ssl"

if ! command -v mkcert &> /dev/null; then
  echo "mkcert is not installed. Install it first."
  exit 1
fi

echo "Installing local CA (if not already done)..."
mkcert -install


# Frontend Certificate
echo "Generating Frontend certificate..."
mkcert localhost
mkdir -p "$OUTPUT_DIR_FRONTEND"

mv localhost.pem "$OUTPUT_DIR_FRONTEND/nginx.crt"
mv localhost-key.pem "$OUTPUT_DIR_FRONTEND/nginx.key"

echo "Done!"
echo "Certificates available at:"
echo " - $OUTPUT_DIR_FRONTEND/nginx.crt"
echo " - $OUTPUT_DIR_FRONTEND/nginx.key"

# Backend Certificate
echo "Generating Backend certificate..."
mkcert localhost
mkdir -p "$OUTPUT_DIR_BACKEND"

mv localhost.pem "$OUTPUT_DIR_BACKEND/server.crt"
mv localhost-key.pem "$OUTPUT_DIR_BACKEND/server.key"

echo "Done!"
echo "Certificates available at:"
echo " - $OUTPUT_DIR_BACKEND/server.crt"
echo " - $OUTPUT_DIR_BACKEND/server.key"

# TODO: add IngressSecret