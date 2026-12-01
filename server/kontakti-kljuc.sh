#!/usr/bin/env sh
# Upis podataka za Google tabelu kontakata i tajne za Cal.com. Pokreće se sa računara, u običnom terminalu:
#   ssh -t root@89.116.139.39 sh /opt/vladan-sajt/server/kontakti-kljuc.sh
# Vrijednosti se upisuju samo u .env.sajt na serveru. Ključ tabele se kuca skriveno.
# Tajna za Cal.com pravi se ovdje i ispisuje jednom, da je prepišeš u Cal.com (Webhook → Secret).
# Poslije upisa ponovo pokreće sajt. Smije se pokrenuti i više puta; tajna za Cal.com ostaje ista.
set -eu
cd "$(dirname "$0")"
[ -f .env.sajt ] || { echo "Nema fajla .env.sajt"; exit 1; }

printf 'Nalijepi adresu web aplikacije (završava se na /exec) i pritisni Enter: '
read -r URL
case "$URL" in
  https://script.google.com/*/exec) ;;
  *) echo "Ovo ne liči na adresu web aplikacije. Ništa nije upisano."; exit 1 ;;
esac

printf 'Nalijepi KONTAKTI_KLJUC (neće se vidjeti) i pritisni Enter: '
stty -echo
trap 'stty echo' EXIT
read -r KEY
stty echo
trap - EXIT
printf '\n'
KEY=${KEY#KONTAKTI_KLJUC=}
printf '%s' "$KEY" | grep -Eq '^[A-Za-z0-9]{32,}$' || { echo "Ovo ne liči na ključ tabele. Ništa nije upisano."; exit 1; }

CAL=$(sed -n 's/^CAL_WEBHOOK_SECRET=//p' .env.sajt | head -1)
[ ${#CAL} -ge 24 ] || CAL=$(od -An -N32 -tx1 /dev/urandom | tr -d ' \n')

# Provjera da tabela prihvata ključ: poziv bez saglasnosti i sa probnim mejlom ništa ne upisuje.
# Podaci idu kroz standardni ulaz, da ključ ne bude u listi procesa.
odgovor=$(printf '{"kljuc":"%s","mejl":"provjera@primjer.test","odakle":"upitnik"}' "$KEY" |
  curl -s -L -m 30 -H 'content-type: application/json' --data-binary @- "$URL" || true)
case "$odgovor" in
  *'"ok":true'*) echo "Tabela: radi" ;;
  *'"greska":"kljuc"'*) echo "Tabela ne prihvata ključ. Ništa nije upisano."; exit 1 ;;
  *) echo "Tabela ne odgovara kako treba (provjeri adresu i da je pristup „svako“). Ništa nije upisano."; exit 1 ;;
esac

umask 077
{
  grep -vE '^(KONTAKTI_URL|KONTAKTI_KLJUC|CAL_WEBHOOK_SECRET)=' .env.sajt
  printf 'KONTAKTI_URL=%s\nKONTAKTI_KLJUC=%s\nCAL_WEBHOOK_SECRET=%s\n' "$URL" "$KEY" "$CAL"
} > .env.sajt.novi
mv .env.sajt.novi .env.sajt
chmod 600 .env.sajt
docker compose up -d

printf '\nZa Cal.com, polje Secret (ne šalji nikome):\n%s\n' "$CAL"
