#!/usr/bin/env sh
# Nova verzija sajta: pokreće se NA RAČUNARU iz korijena repoa (Git Bash): sh server/objavi.sh
# Repo je privatan, pa server ne povlači kod sa GitHuba: zadnji commit (samo sajt/ i server/)
# se šalje preko SSH-a, a na serveru se napravi nova slika i zamijeni kontejner.
# Necommitovane izmjene se NE šalju.
set -eu
cd "$(dirname "$0")/.."

SERVER="${SERVER:-root@89.116.139.39}"
VERZIJA="$(git rev-parse --short HEAD)"

git archive --format=tar HEAD sajt server | ssh "$SERVER" "
  set -e
  cd /opt/vladan-sajt
  # sajt/ se mijenja cijeli; server/ se samo prepisuje, da ostanu tajne (npr. server/umami/.env)
  rm -rf sajt
  tar -x
  echo $VERZIJA > VERZIJA
  cd server
  docker compose up -d --build
  docker image prune -f >/dev/null
  docker compose ps
"
echo "Objavljena verzija $VERZIJA"
