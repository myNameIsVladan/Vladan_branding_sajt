#!/usr/bin/env sh
# Upis OpenAI API ključa za chat agenta. Pokreće se sa računara, u običnom terminalu:
#   ssh -t root@89.116.139.39 sh /opt/vladan-sajt/server/hermes-webchat/api-kljuc.sh
# Ključ se kuca skriveno, ne ispisuje se, ne ulazi u istoriju komandi ni u git i ne vidi se u listi procesa.
# Upisuje se samo u .env profila webchat. Model se mijenja tek sa: sh server/hermes-webchat/postavi.sh
set -eu
C=hermes-agent-microvm-nt4i-hermes-1
P=/opt/data/profiles/webchat

printf 'Nalijepi OpenAI API ključ (neće se vidjeti) i pritisni Enter: '
stty -echo
trap 'stty echo' EXIT
read -r KEY
stty echo
trap - EXIT
printf '\n'
case "$KEY" in
  sk-*) ;;
  *) echo "Ovo ne liči na OpenAI ključ (počinje sa sk-). Ništa nije upisano."; exit 1 ;;
esac

# Ključ ide kroz standardni ulaz; Python ga prvo provjeri kod OpenAI-ja, pa upiše.
printf '%s\n' "$KEY" | docker exec -i -u 10000 "$C" /opt/hermes/.venv/bin/python -P -c '
import os, sys, urllib.error, urllib.request
key = sys.stdin.readline().strip()
try:
    req = urllib.request.Request("https://api.openai.com/v1/models", headers={"Authorization": "Bearer " + key})
    urllib.request.urlopen(req, timeout=20).read(100)
except urllib.error.HTTPError as e:
    sys.exit("OpenAI ne prihvata ključ (HTTP %d). Ništa nije upisano." % e.code)
except Exception as e:
    sys.exit("OpenAI nije dostupan (%s). Ništa nije upisano." % type(e).__name__)
path = "'"$P"'/.env"
lines = [l for l in open(path).read().splitlines() if l and not l.startswith("OPENAI_API_KEY=")]
fd = os.open(path, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
os.write(fd, ("\n".join(lines + ["OPENAI_API_KEY=" + key]) + "\n").encode())
os.close(fd)
print("Ključ je provjeren i upisan.")
'
unset KEY
