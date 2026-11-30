#!/usr/bin/env sh
# Instalira tab „Chat sa sajta“ u Hermes dashboard i dodaje agenta „webchat“ na pregled Personal AI OS.
# Pokreće se NA RAČUNARU: sh server/hermes-dashboard/instaliraj.sh https://proba.vladandjurovic.me
set -eu
cd "$(dirname "$0")"
SAJT="${1:?Upiši adresu sajta, npr. https://proba.vladandjurovic.me}"
SERVER="${SERVER:-root@89.116.139.39}"
C=hermes-agent-microvm-nt4i-hermes-1

tar -cf - webchat-inbox | ssh "$SERVER" "docker exec -i -u 10000 $C sh -c 'mkdir -p /opt/data/plugins && tar -xf - -C /opt/data/plugins'"

ssh "$SERVER" "SAJT='$SAJT' sh -s" <<'REMOTE'
set -eu
C=hermes-agent-microvm-nt4i-hermes-1
# Token prelazi iz .env.chat u fajl dashboarda, bez ispisa.
T=$(sed -n 's/^CHAT_ADMIN_TOKEN=//p' /opt/vladan-sajt/server/.env.chat | head -1)
[ -n "$T" ] || { echo "Nema CHAT_ADMIN_TOKEN"; exit 1; }
printf '{"url":"%s","token":"%s"}\n' "$SAJT" "$T" |
  docker exec -i -u 10000 "$C" sh -c 'umask 077; cat > /opt/data/pai/webchat_admin.json'
# Deseti agent na pregledu (samo prikaz: ime, uloga, boja)
docker exec -u 10000 "$C" sh -c '[ -f /opt/data/pai/config.json.before-webchat ] || cp /opt/data/pai/config.json /opt/data/pai/config.json.before-webchat'
docker exec -i -u 10000 "$C" /opt/hermes/.venv/bin/python - <<'PY'
import json
path = "/opt/data/pai/config.json"
cfg = json.load(open(path, encoding="utf-8"))
cfg.setdefault("agents", {})["webchat"] = {"label": "Webchat", "role": "Odgovara u chatu na sajtu, bez alata", "model": "gpt-6.2-sol", "color": "#5f7d00"}
json.dump(cfg, open(path, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
print("agenata na pregledu:", len(cfg["agents"]))
PY
docker exec -u 10000 -e HERMES_HOME=/opt/data "$C" hermes plugins enable webchat-inbox 2>&1 | grep -v 'out of sync' | tail -3
# Restart samo dashboard servisa: gateway, Telegram i cron se ne diraju
docker exec "$C" /command/s6-svc -r /run/service/dashboard
echo "dashboard je ponovo pokrenut"
REMOTE
