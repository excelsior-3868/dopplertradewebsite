#!/usr/bin/env bash
# Rebuild and restart after you change code in /home/dopplertrade. Run ON THE VPS.
set -euo pipefail
cd /home/dopplertrade
docker compose up -d --build
docker image prune -f >/dev/null
docker compose ps
