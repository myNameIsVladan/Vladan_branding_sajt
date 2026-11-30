#!/usr/bin/env sh
# NA SERVERU: prepisuje ključ profila webchat u .env.most, bez ispisa.
set -eu
cd "$(dirname "$0")"
umask 077
docker exec hermes-agent-microvm-nt4i-hermes-1 sed -n 's/^API_SERVER_KEY=/HERMES_WEBCHAT_KEY=/p' /opt/data/profiles/webchat/.env > .env.most.novi
[ -s .env.most.novi ] || { echo "Ključ profila webchat nije nađen"; rm -f .env.most.novi; exit 1; }
mv .env.most.novi .env.most
echo ".env.most je napravljen"
