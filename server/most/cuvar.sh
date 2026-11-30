#!/usr/bin/env sh
# NA SERVERU, iz crona: svaka 2 minuta provjeri posrednika, a jednom dnevno obriši stare Hermes kopije razgovora.
cd "$(dirname "$0")" || exit 1
H=hermes-agent-microvm-nt4i-hermes-1
if [ "${1:-}" = ciscenje ]; then
  docker exec -u 10000 -e HERMES_HOME=/opt/data "$H" hermes -p webchat sessions prune --older-than 7 --yes >/dev/null 2>&1
  exit 0
fi
[ "$(docker inspect -f '{{.State.Running}}' "$H" 2>/dev/null)" = true ] || exit 0
stanje=$(docker inspect -f '{{.State.Health.Status}}' vladan-most 2>/dev/null)
case "$stanje" in healthy | starting) exit 0 ;; esac
echo "$(date -Is) posrednik nije zdrav ($stanje), pravim ga ponovo"
docker compose up -d --build --force-recreate
