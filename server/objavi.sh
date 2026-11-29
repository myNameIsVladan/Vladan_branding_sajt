#!/usr/bin/env sh
# Nova verzija sajta na serveru: povuče kod sa GitHuba, napravi novu sliku i zamijeni kontejner.
# Pokreće se na serveru iz foldera server/: ./objavi.sh
set -eu
cd "$(dirname "$0")"

git pull --ff-only
docker compose build sajt
docker compose up -d
docker image prune -f >/dev/null
docker compose ps
