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

## Stanje (29. 11. 2026)

- Port 80 drži Hermes (`docker-compose.override.yml`: `80:9119`). Caddy još nije pokrenut.
- Sajt radi u kontejneru `vladan-sajt-sajt-1` (zdrav), dostupan samo unutar servera. Caddyfile je provjeren (`caddy validate`).
- `/docker/caddy` je pripremljen 28. 11. 2026 (samo Hermes), sa uputstvom `PREBACIVANJE.md`
  i rezervnom kopijom u `/root/backup-2026-11-28`.
- Domen `vladandjurovic.me` je na Hostinger DNS-u i još ne pokazuje na server.

## Prvo pokretanje (radimo zajedno, svaki korak uz tvoju potvrdu)

1. **DNS za probu:** ✅ urađeno 29. 11. 2026: A zapis `proba` → `89.116.139.39` (TTL 300). Glavni domen se ne dira.
2. **Sajt:** ✅ urađeno 29. 11. 2026. Mreža `web` je napravljena, a kod je u `/opt/vladan-sajt`.
   Repo je privatan, pa se kod šalje sa računara (`sh server/objavi.sh`, vidi dolje), a ne kloniše se.
   Build traje oko minut. Sajt još nije dostupan spolja, a Hermes radi kao i prije.
3. **Caddy:** kopirati `server/caddy/Caddyfile` i `docker-compose.yml` u `/docker/caddy`.
4. **Prebacivanje porta 80 sa Hermesa na Caddy** po `/docker/caddy/PREBACIVANJE.md`.
   Restart Hermesa gasi ono što je ručno pokrenuto u kontejneru (npr. tmux), pa to prvo sačuvamo.
   Hermes je nedostupan oko minut.
5. **Provjera:**
   - `curl -I https://upbeat-fern-964029.hostingersite.com/login` → 200 (Hermes radi kao prije)
   - `https://proba.vladandjurovic.me` → sajt sa HTTPS-om (`docker compose logs caddy` u `/docker/caddy`)

**Povratak ako nešto ne valja:** vratiti override iz backupa, `docker compose down` u `/docker/caddy`,
`docker compose up -d` za Hermes. Sajt može ostati upaljen, jer ništa ne smeta.

**Rizik:** Hostinger upravlja Hermes compose fajlovima. Ako pri njihovom ažuriranju vrate `80:9119`,
Hermes i Caddy će se sudariti na portu 80. Poslije svakog ažuriranja Hermesa provjeriti `docker ps`.

## Nova verzija sajta

Na računaru, iz korijena repoa (Git Bash):

```sh
sh server/objavi.sh
```

Skripta pošalje zadnji commit (`sajt/` i `server/`) preko SSH-a, napravi novu sliku i zamijeni kontejner
(kratak prekid od par sekundi). Necommitovane izmjene se ne šalju. Verzija je zapisana u `/opt/vladan-sajt/VERZIJA`.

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
