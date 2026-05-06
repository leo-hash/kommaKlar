#!/usr/bin/env bash

set -e

OUTPUT_DIR_FRONTEND="./kommaKlarFrontend/ssl"
OUTPUT_DIR_BACKEND="./kommaKlarBackend/ssl"

# check mkcert
if ! command -v mkcert >/dev/null 2>&1; then
  echo "install mkcert..."
  sudo apt update
  sudo apt install -y mkcert
fi

# check libnss3-tools
if ! dpkg -s libnss3-tools >/dev/null 2>&1; then
  echo "install libnss3-tools..."
  sudo apt update
  sudo apt install -y libnss3-tools
fi

echo "Installing local CA..."
mkcert -install

# FRONTEND
echo "Generating Frontend certificate..."
mkdir -p "$OUTPUT_DIR_FRONTEND"

mkcert \
  -cert-file "$OUTPUT_DIR_FRONTEND/nginx.crt" \
  -key-file "$OUTPUT_DIR_FRONTEND/nginx.key" \
  localhost 127.0.0.1 ::1

echo "Frontend cert done"

# BACKEND
echo "Generating Backend certificate..."
mkdir -p "$OUTPUT_DIR_BACKEND"

mkcert \
  -cert-file "$OUTPUT_DIR_BACKEND/server.crt" \
  -key-file "$OUTPUT_DIR_BACKEND/server.key" \
  localhost 127.0.0.1 ::1

echo "Backend cert done"

echo "All certificates generated successfully"


# TODO: generate ingressSecret