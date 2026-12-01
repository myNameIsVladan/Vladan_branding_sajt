#!/usr/bin/env sh
# NA SERVERU: kaže Telegramu da Vladanove odgovore botu šalje sajtu. Token se ne ispisuje i ne vidi se u listi procesa.
#   sh telegram-webhook.sh https://proba.vladandjurovic.me      (pri lansiranju: https://vladandjurovic.me)
set -eu
cd "$(dirname "$0")"
SAJT="${1:?Upiši adresu sajta, npr. https://proba.vladandjurovic.me}"
T=$(sed -n 's/^TELEGRAM_BOT_TOKEN=//p' .env.sajt | head -1)
[ -n "$T" ] || { echo "Nema TELEGRAM_BOT_TOKEN u .env.sajt"; exit 1; }
# Ista izvedena tajna kao u sajt/lib/chat/telegram.ts
S=$(printf 'telegram-webhook:%s' "$T" | sha256sum | cut -d' ' -f1)
printf 'url = "https://api.telegram.org/bot%s/setWebhook"\ndata = "url=%s/api/telegram"\ndata = "secret_token=%s"\ndata = "allowed_updates=%%5B%%22message%%22%%2C%%22callback_query%%22%%5D"\n' "$T" "$SAJT" "$S" |
  curl -s -m 20 -K -
echo
printf 'url = "https://api.telegram.org/bot%s/getWebhookInfo"\n' "$T" | curl -s -m 20 -K - |
  sed -e 's/"ip_address":"[^"]*",\{0,1\}//'
echo
