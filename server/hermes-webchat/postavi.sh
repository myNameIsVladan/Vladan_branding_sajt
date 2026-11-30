#!/usr/bin/env sh
# Postavlja ili osvježava profil webchat na serveru. Pokreće se NA RAČUNARU: sh server/hermes-webchat/postavi.sh
set -eu
cd "$(dirname "$0")"
SERVER="${SERVER:-root@89.116.139.39}"
C=hermes-agent-microvm-nt4i-hermes-1
P=/opt/data/profiles/webchat

ssh "$SERVER" "docker exec $C test -d $P || docker exec -u 10000 -e HERMES_HOME=/opt/data $C hermes profile create webchat --no-skills --no-alias"
ssh "$SERVER" "docker exec -i -u 10000 -e HERMES_HOME=$P -e HOME=/tmp -e WEBCHAT_MODEL=${WEBCHAT_MODEL:-} -e WEBCHAT_EFFORT=${WEBCHAT_EFFORT:-} $C /opt/hermes/.venv/bin/python -P -" < postavi.py
ssh "$SERVER" "docker exec -i -u 10000 $C sh -c 'cat > $P/SOUL.md'" < SOUL.md
echo "SOUL.md je postavljen."
