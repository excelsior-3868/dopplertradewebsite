#!/usr/bin/env bash
# Database + uploads backup. Run ON THE VPS. Keeps the 14 newest backups.
set -euo pipefail
cd /home/dopplertrade
mkdir -p backups
stamp=$(date +%Y%m%d-%H%M%S)
docker compose exec -T db pg_dump -U strapi -d strapi | gzip > "backups/db-$stamp.sql.gz"
docker compose exec -T cms tar -C /app/public -czf - uploads > "backups/uploads-$stamp.tar.gz"
ls -1t backups/db-*.sql.gz | tail -n +15 | xargs -r rm --
ls -1t backups/uploads-*.tar.gz | tail -n +15 | xargs -r rm --
echo "Backup written: backups/*-$stamp.*"
