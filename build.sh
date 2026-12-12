#!/usr/bin/env bash
set -e

cd "$(dirname "$0")"

python3 backend/manage.py migrate --noinput

cd frontend
npm install
npm run build