# Doppler Trade website

- `cms/` Strapi 5 (content, English + Nepali). `web/` Next.js 16 frontend. `docker-compose.yml` runs Postgres, Strapi and the site.
- Lives in `/home/dopplertrade` on the VPS. Secrets are in `/home/dopplertrade/.env` (never commit it).
- Site: 127.0.0.1:3100, CMS: 127.0.0.1:1338, both behind the panel's nginx (`/www/server/panel/vhost/nginx/dopplertrade.com.np.conf`).

## Open the CMS admin (before DNS/HTTPS)
    ssh -i ~/.ssh/dopplertrade_deploy -p 1033 -L 8099:127.0.0.1:8099 root@161.97.101.7
Then browse to http://localhost:8099/admin and create your admin account.

## Common tasks (on the VPS, in /home/dopplertrade)
- Redeploy: `scripts/deploy.sh`
- Backup: `scripts/backup.sh`
- HTTPS (after DNS works): `scripts/enable-https.sh`
- Logs: `docker compose logs -f web cms`
