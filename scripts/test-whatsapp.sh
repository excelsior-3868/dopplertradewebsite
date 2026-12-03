#!/usr/bin/env bash
# Sends one test WhatsApp message with the settings in /home/dopplertrade/.env. Run ON THE VPS.
set -euo pipefail
cd /home/dopplertrade
set -a; . ./.env; set +a
: "${WHATSAPP_ALERT_PHONE:?Set WHATSAPP_ALERT_PHONE in .env}"
: "${CALLMEBOT_APIKEY:?Set CALLMEBOT_APIKEY in .env}"
curl -sG --max-time 15 "https://api.callmebot.com/whatsapp.php" \
  --data-urlencode "phone=$WHATSAPP_ALERT_PHONE" \
  --data-urlencode "text=Doppler Trade alerts are working." \
  --data-urlencode "apikey=$CALLMEBOT_APIKEY" | sed 's/<[^>]*>//g' | head -5
echo
