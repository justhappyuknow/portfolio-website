#!/usr/bin/env bash
set -e

cd "$(dirname "$0")"

python3 -m venv .venv
.venv/bin/python -m pip install --upgrade pip
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python backend/manage.py migrate --noinput

cd frontend
npm install
npm run build