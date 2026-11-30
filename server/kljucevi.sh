#!/usr/bin/env sh
# Šalje server/.env.sajt na server i ponovo pokreće sajt. Pokreće se NA RAČUNARU (Git Bash): sh server/kljucevi.sh
# Vrijednosti ključeva se nigdje ne ispisuju.
set -eu
cd "$(dirname "$0")"
SERVER="${SERVER:-root@89.116.139.39}"
[ -f .env.sajt ] || { echo "Nema fajla server/.env.sajt"; exit 1; }

# Čisti ono što Notepad ili lijepljenje mogu dodati: BOM, CR, razmake oko = i navodnike.
ocisti() {
  LC_ALL=C sed -E -e '1s/^\xEF\xBB\xBF//' -e 's/\r$//' -e 's/^([A-Z_]+)[[:space:]]*=[[:space:]]*/\1=/' \
    -e 's/[[:space:]]+$//' -e "s/^([A-Z_]+)=[\"'](.*)[\"']\$/\1=\2/" .env.sajt
}

for k in SUPABASE_URL SUPABASE_SECRET_KEY RESEND_API_KEY TELEGRAM_BOT_TOKEN; do
  ocisti | grep -Eq "^$k=.+" || { echo "U fajlu je prazno: $k (da li si sačuvao fajl?)"; exit 1; }
done

ocisti | ssh "$SERVER" 'umask 077; cat > /opt/vladan-sajt/server/.env.sajt.novi'

ssh "$SERVER" 'sh -s' <<'REMOTE'
set -eu
cd /opt/vladan-sajt/server
# Chat ID koji je već nađen na serveru se čuva, ako je u novom fajlu prazan.
stari=""
[ -f .env.sajt ] && stari=$(sed -n 's/^TELEGRAM_CHAT_ID=//p' .env.sajt | head -1)
mv .env.sajt.novi .env.sajt
chmod 600 .env.sajt

get() { sed -n "s/^$1=//p" .env.sajt | head -1; }
# Adresa i zaglavlja idu kroz curl -K, da ključ ne bude u listi procesa.
tg() { printf 'url = "https://api.telegram.org/bot%s/%s"\n' "$(get TELEGRAM_BOT_TOKEN)" "$1" | curl -s -m 15 -K - || true; }

if tg getMe | grep -q '"ok":true'; then echo "Telegram token: radi"; else echo "Telegram token: NE RADI, provjeri TELEGRAM_BOT_TOKEN"; fi

kod=$(printf 'url = "%s/rest/v1/upiti?select=id&limit=1"\nheader = "apikey: %s"\n' "$(get SUPABASE_URL)" "$(get SUPABASE_SECRET_KEY)" |
  curl -s -m 15 -o /dev/null -w '%{http_code}' -K - || true)
if [ "$kod" = 200 ]; then echo "Supabase ključ: radi"; else echo "Supabase ključ: NE RADI (status $kod), provjeri SUPABASE_SECRET_KEY"; fi

case "$(get RESEND_API_KEY)" in
  re_*) echo "Resend ključ: upisan (provjerava se probnim upitom)" ;;
  *) echo "Resend ključ: NE LIČI na Resend ključ (počinje sa re_)" ;;
esac

if [ -z "$(get TELEGRAM_CHAT_ID)" ]; then
  id=$stari
  [ -n "$id" ] || id=$(tg getUpdates | grep -o '"chat":{"id":-\{0,1\}[0-9]*' | tail -1 | sed 's/.*://')
  if [ -n "$id" ]; then sed -i "s/^TELEGRAM_CHAT_ID=.*/TELEGRAM_CHAT_ID=$id/" .env.sajt; fi
fi
if [ -n "$(get TELEGRAM_CHAT_ID)" ]; then echo "Telegram chat ID: upisan"
else echo "Telegram chat ID: NIJE nađen. Pošalji botu poruku i pokreni skriptu ponovo."; fi

docker compose up -d
REMOTE
echo "Gotovo."
