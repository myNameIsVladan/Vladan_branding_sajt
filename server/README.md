# Sajt na Hostinger serveru (Docker + Caddy)

Server: Hostinger paket **APP 2** (managed app sa Hermes Agentom), IP `89.116.139.39`, root SSH,
2 vCPU, 6 GB RAM, 80 GB. Sajt radi na istom serveru kao Hermes, svako u svom kontejneru.

```
                 ┌─► hermes:9119   (Hermes dashboard, upbeat-fern-964029.hostingersite.com)
internet ─► Caddy (80/443)
                 └─► sajt:3000     (Next.js, proba.vladandjurovic.me → vladandjurovic.me)
```

| Folder u repou | Na serveru | Šta je |
| --- | --- | --- |
| `server/docker-compose.yml` | `/opt/vladan-sajt/server` | kontejner sajta (mreža `web`) |
| `server/caddy/` | `/docker/caddy` | zajednički Caddy (mreže `web` i Hermesova) |
| — | `/docker/hermes-agent-microvm-nt4i` | Hermes (Hostinger), ne mijenja se osim porta 80 |

## Stanje (29. 11. 2026, 14:31 UTC)

- **Caddy drži portove 80 i 443** (`/docker/caddy`, kontejner `caddy-caddy-1`). Hermes više nema port 80
  (`docker-compose.override.yml`: `ports: !reset []`, pa nema ni nasumičnog porta).
- Hermes dashboard radi kao prije preko `upbeat-fern-964029.hostingersite.com` (hCDN → Caddy → hermes:9119).
- Sajt je javno na **https://proba.vladandjurovic.me** (HTTPS, `noindex`). `http://` i IP preusmjeravaju na HTTPS.
- Rezervna kopija prije prebacivanja: `/root/backup-2026-11-29` (root iz kontejnera, stari override, stari `/docker/caddy`,
  spisak procesa i komanda tmux sesije `vladan-branding-remote`, koja je restartom ugašena).
- Hermes nema nijedan javni port (override: `ports: !reset []`, 29. 11. 2026). Do njega se stiže samo kroz Caddy.
- Domen `vladandjurovic.me` (glavni) još ne pokazuje na server.

## Prvo pokretanje (radimo zajedno, svaki korak uz tvoju potvrdu)

1. **DNS za probu:** ✅ urađeno 29. 11. 2026: A zapis `proba` → `89.116.139.39` (TTL 300). Glavni domen se ne dira.
2. **Sajt:** ✅ urađeno 29. 11. 2026. Mreža `web` je napravljena, a kod je u `/opt/vladan-sajt`.
   Repo je privatan, pa se kod šalje sa računara (`sh server/objavi.sh`, vidi dolje), a ne kloniše se.
   Build traje oko minut. Sajt još nije dostupan spolja, a Hermes radi kao i prije.
3. **Caddy:** ✅ urađeno 29. 11. 2026: `server/caddy/Caddyfile` i `docker-compose.yml` su u `/docker/caddy`.
4. **Prebacivanje porta 80 sa Hermesa na Caddy:** ✅ urađeno 29. 11. 2026, po `/docker/caddy/PREBACIVANJE.md`.
   Restart Hermesa gasi ono što je ručno pokrenuto u kontejneru (npr. tmux), pa to prvo sačuvamo.
   Hermes je nedostupan oko minut.
5. **Provjera:**
   - `curl -I https://upbeat-fern-964029.hostingersite.com/login` → 200 (Hermes radi kao prije)
   - `https://proba.vladandjurovic.me` → sajt sa HTTPS-om (`docker compose logs caddy` u `/docker/caddy`)

**Povratak ako nešto ne valja:** vratiti override iz backupa, `docker compose down` u `/docker/caddy`,
`docker compose up -d` za Hermes. Sajt može ostati upaljen, jer ništa ne smeta.

**Rizik:** Hostinger upravlja Hermes compose fajlovima. Ako pri njihovom ažuriranju vrate `80:9119` ili prepišu override,
Hermes i Caddy će se sudariti na portu 80. Poslije svakog ažuriranja Hermesa provjeriti `docker ps`.

## Umami (analitika)

- `server/umami/docker-compose.yml` → `/opt/vladan-sajt/server/umami`. Kontejneri `umami-umami-1` i `umami-db-1`,
  bez javnih portova. Baza je samo na internoj mreži, a Umami na mreži `web` (do njega dolazi Caddy).
- Tajne su u `/opt/vladan-sajt/server/umami/.env` (napravljene na serveru sa `openssl rand -hex 32`, nikad u chatu ni repou).
- Skripta se zove `s.js`, a podaci idu na `/api/s` (neutralna imena, da ih blokeri rjeđe zaustave).
- Adresa: `https://analitika.vladandjurovic.me` (DNS zapis `A analitika`, blok u Caddyfile-u).
- Prva prijava: `admin` / `umami`. Lozinku Vladan mijenja odmah, pa se u Umamiju dodaje sajt `vladandjurovic.me`,
  a njegov Website ID ide u `sajt/lib/site.ts` (`ANALYTICS.websiteId`). Dok je ID prazan, sajt ne učitava skriptu.
- Lozinka je promijenjena i sajt je dodat 29. 11. 2026 (Website ID `fb5cdfea-…`), pa je privremeno IP ograničenje skinuto.

## Nova verzija sajta

Na računaru, iz korijena repoa (Git Bash):

```sh
sh server/objavi.sh
```

Skripta pošalje zadnji commit (`sajt/` i `server/`) preko SSH-a, napravi novu sliku i zamijeni kontejner
(kratak prekid od par sekundi). Necommitovane izmjene se ne šalju. Verzija je zapisana u `/opt/vladan-sajt/VERZIJA`.

## Ključevi za slanje upita

Fajl `/opt/vladan-sajt/server/.env.sajt` (prava 600, samo na serveru; primjer je `server/.env.sajt.example`).
`objavi.sh` ga ne briše. Poslije izmjene: `docker compose up -d`. Uputstvo: `faza-7-kljucevi.md`.

## Lansiranje na vladandjurovic.me (kasnije, uz tvoje „da“)

1. U `/docker/caddy/Caddyfile` otkomentarisati blokove za `vladandjurovic.me`, `www` (i po želji `hermes.`),
   pa `docker compose exec caddy caddy reload --config /etc/caddy/Caddyfile`.
2. Tek tada DNS: A zapisi `@` i `www` na `89.116.139.39` (izmjena DNS-a ide uz potvrdu).
   Mejl zapisi (MX, SPF, DKIM za Hostinger mail) ostaju kakvi jesu.
3. Caddy sam dobije sertifikat čim DNS proradi. Probnu adresu poslije gasimo.

## Korisno

- Stanje: `docker ps`. Logovi: `docker compose logs -f sajt` (u `/opt/vladan-sajt/server`).
- Probna adresa šalje `X-Robots-Tag: noindex, nofollow`, a `/lab` u produkciji vraća 404.
- Volume `caddy_data` čuva sertifikate. Ne brisati ga, jer Let's Encrypt ograničava broj zahtjeva.

## Live chat (faza 8)

Opis, test i provjere: [faza-8-chat.md](../faza-8-chat.md). `objavi.sh` pravi volumen `vladan_most_sock`, token za inbox (`.env.chat`)
i osvježava posrednika ako postoji `most/.env.most`. Prvo postavljanje na novom serveru:

1. Na računaru: `sh server/hermes-webchat/postavi.sh`, pa `sh server/objavi.sh`.
2. Na serveru u `/opt/vladan-sajt/server`: `sh most/kljuc.sh`, `docker compose -f most/docker-compose.yml up -d --build`, `sh telegram-webhook.sh <adresa sajta>`.
3. U cron na serveru: `*/2 * * * * sh /opt/vladan-sajt/server/most/cuvar.sh` i `35 3 * * * sh /opt/vladan-sajt/server/most/cuvar.sh ciscenje`.
4. Na računaru: `sh server/hermes-dashboard/instaliraj.sh <adresa sajta>`.

## Zaštita SSH prijave (1. 12. 2026.)

Ovo je podešeno direktno na serveru i `objavi.sh` ga ne postavlja; na novom serveru treba ponoviti.

- Prijava je moguća **samo ključem**: `/etc/ssh/sshd_config.d/10-samo-kljuc.conf` (`PasswordAuthentication no`).
- `fail2ban` (`/etc/fail2ban/jail.local`): poslije 5 neuspjelih pokušaja u 10 minuta adresa se blokira na sat.
- Stanje: `fail2ban-client status sshd`
- Odblokiranje adrese (sa druge adrese ili poslije isteka sata): `fail2ban-client set sshd unbanip <adresa>`
- Povratak: obrisati fajl iz `sshd_config.d`, pa `systemctl reload ssh`; za fail2ban `systemctl disable --now fail2ban`.

## Poslije lansiranja (1. 12. 2026.)

`sh server/objavi.sh` mijenja **pravi sajt** (`vladandjurovic.me`). `proba.vladandjurovic.me` pokazuje isti servis, pa se izmjene prije objave provjeravaju lokalno.


## Čuvanje podataka i oznake klijenata (1. 12. 2026)

Redoslijed pri prvoj objavi ove izmjene:

1. U Supabase pokrenuti `server/supabase/cuvanje.sql` (prije objave koda).
2. `sh server/hermes-webchat/postavi.sh`, pa `test_agent.py`. U chatu više nema polja ni linka za mejl: dugme za zakazivanje prikazuje se uz Hermesovu oznaku `[[PREDAJA]]` (novo pravilo u `SOUL.md`). Ako test padne, ne objavljivati.
3. `sh server/objavi.sh`
4. Na serveru: `sh /opt/vladan-sajt/server/telegram-webhook.sh https://vladandjurovic.me` (da bi radila dugmad u Telegramu).
5. Na serveru u `crontab -e` dodati tri reda iz zaglavlja `server/odrzavanje.sh`.
6. Provjeriti: `sh /opt/vladan-sajt/server/odrzavanje.sh chat` ne ispisuje ništa, a `/klijenti` u Telegramu dobija odgovor.
