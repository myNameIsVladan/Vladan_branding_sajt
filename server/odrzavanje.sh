#!/usr/bin/env sh
# NA SERVERU, iz crona: zove redovne poslove sajta. Token ostaje unutar kontejnera sajta.
#   sh odrzavanje.sh chat | klijenti | mjesecni
# Cron (vrijeme servera je UTC):
#   */10 * * * * sh /opt/vladan-sajt/server/odrzavanje.sh chat
#   0 9 * * *    sh /opt/vladan-sajt/server/odrzavanje.sh klijenti
#   30 9 1 * *   sh /opt/vladan-sajt/server/odrzavanje.sh mjesecni
cd "$(dirname "$0")" || exit 1
case "${1:-}" in chat | klijenti | mjesecni) ;; *) echo "Upiši posao: chat, klijenti ili mjesecni"; exit 1 ;; esac
docker compose exec -T -e POSAO="$1" sajt node -e '
fetch("http://127.0.0.1:3000/api/odrzavanje?posao=" + process.env.POSAO, {
  method: "POST",
  headers: { authorization: "Bearer " + process.env.CHAT_ADMIN_TOKEN },
  signal: AbortSignal.timeout(60000),
}).then(async (r) => { if (!r.ok) { console.error("odrzavanje " + process.env.POSAO + ": HTTP " + r.status); process.exit(1); } })
  .catch((e) => { console.error("odrzavanje: " + e.message); process.exit(1); });
' || echo "$(date -Is) posao $1 nije uspio"
