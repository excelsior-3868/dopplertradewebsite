#!/usr/bin/env bash
# Run ON THE VPS once dopplertrade.com.np, www and cms are set up in DNS (a Cloudflare proxy is fine;
# there is no direct-IP check, certbot's own HTTP check will fail if the domain does not reach this server).
# Gets a free Let's Encrypt certificate and switches the nginx site to HTTPS.
set -euo pipefail

DOMAINS=(dopplertrade.com.np www.dopplertrade.com.np)
# cms is only added once its DNS record exists; re-run this script after adding it to extend the certificate.
if [ -n "$(getent ahostsv4 cms.dopplertrade.com.np | head -1)" ]; then DOMAINS+=(cms.dopplertrade.com.np); else echo "Note: cms.dopplertrade.com.np has no DNS record yet, so it is not in the certificate."; fi
CONF=/www/server/panel/vhost/nginx/dopplertrade.com.np.conf
EMAIL="${LE_EMAIL:-get@dopplertrade.com.np}"

certbot certonly --webroot -w /var/www/letsencrypt --cert-name dopplertrade.com.np \
  $(printf -- '-d %s ' "${DOMAINS[@]}") --expand --non-interactive --agree-tos -m "$EMAIL"

cp "$CONF" "$CONF.http.bak"
CERT=/etc/letsencrypt/live/dopplertrade.com.np
SSL="ssl_certificate $CERT/fullchain.pem;
    ssl_certificate_key $CERT/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_session_cache shared:SSL:10m;
    ssl_session_timeout 10m;
    add_header Strict-Transport-Security \"max-age=31536000\" always;"

cat > "$CONF" <<NGINX
# Doppler Trade (HTTPS). Managed from /home/dopplertrade/scripts/enable-https.sh
server {
    listen 80;
    listen [::]:80;
    server_name dopplertrade.com.np www.dopplertrade.com.np cms.dopplertrade.com.np;
    location ~ /.well-known/acme-challenge { allow all; root /var/www/letsencrypt; }
    location / { return 301 https://\$host\$request_uri; }
}

server {
    listen 443 ssl;
    listen [::]:443 ssl;
    server_name www.dopplertrade.com.np;
    $SSL
    return 301 https://dopplertrade.com.np\$request_uri;
}

server {
    listen 443 ssl;
    listen [::]:443 ssl;
    server_name dopplertrade.com.np;
    $SSL
    access_log /www/wwwlogs/dopplertrade.com.np-access.log;
    error_log /www/wwwlogs/dopplertrade.com.np-error.log;
    client_max_body_size 12m;
    include /home/dopplertrade/nginx/uploads.conf;
    location / {
        proxy_pass http://127.0.0.1:3100;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_http_version 1.1;
        proxy_read_timeout 60s;
    }
}

server {
    listen 443 ssl;
    listen [::]:443 ssl;
    server_name cms.dopplertrade.com.np;
    $SSL
    access_log /www/wwwlogs/cms.dopplertrade.com.np-access.log;
    error_log /www/wwwlogs/cms.dopplertrade.com.np-error.log;
    client_max_body_size 64m;
    location / {
        proxy_pass http://127.0.0.1:1338;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_http_version 1.1;
        proxy_read_timeout 120s;
    }
}

# Private door to the CMS admin for use over an SSH tunnel.
server {
    listen 127.0.0.1:8099;
    server_name _;
    client_max_body_size 64m;
    location / {
        proxy_pass http://127.0.0.1:1338;
        proxy_set_header Host \$host;
        proxy_set_header X-Forwarded-For \$remote_addr;
        proxy_set_header X-Forwarded-Proto https;
        proxy_http_version 1.1;
        proxy_read_timeout 120s;
    }
}
NGINX

if nginx -t; then
  nginx -s reload
  echo "HTTPS is on: https://dopplertrade.com.np"
else
  echo "nginx test failed, restoring the HTTP config"
  cp "$CONF.http.bak" "$CONF"
  nginx -t && nginx -s reload
  exit 1
fi
