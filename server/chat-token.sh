#!/usr/bin/env sh
# NA SERVERU: pravi token za chat inbox ako ga nema. Ne ispisuje ga.
set -eu
cd "$(dirname "$0")"
if [ ! -s .env.chat ]; then
  umask 077
  printf 'CHAT_ADMIN_TOKEN=%s\n' "$(openssl rand -hex 32)" > .env.chat
  echo ".env.chat je napravljen"
fi
