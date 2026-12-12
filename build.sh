#!/usr/bin/env bash
set -e

cd "$(dirname "$0")"

python3 -m pip install -r requirements.txt
python3 backend/manage.py migrate --noinput

cd frontend
npm install
npm run build