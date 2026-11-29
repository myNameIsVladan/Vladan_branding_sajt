# Sajt na Hostinger VPS-u (Docker + Caddy)

Dva kontejnera:

- **sajt**: Next.js (`sajt/Dockerfile`, `output: "standalone"`). Port 3000 nije otvoren napolje.
- **caddy**: dočekuje posjetioce na 80/443, sam dobija i obnavlja HTTPS sertifikat i šalje zahtjeve sajtu.

Hermes ima svoj compose i ovaj fajl ga ne dira.

```
internet ──► Caddy (80/443, HTTPS) ──► sajt:3000 (Next.js)
```

## Prije prvog pokretanja (radimo zajedno)

1. **Portovi 80 i 443 moraju biti slobodni.** Na serveru: `ss -tlnp | grep -E ':(80|443)\s'`.
   Ako ih nešto drži (npr. Hermes dashboard ili stari nginx), prvo se dogovaramo šta s tim.
2. **Firewall** (Hostinger panel i `ufw`, ako je uključen) mora puštati 80/tcp, 443/tcp i 443/udp.
   Svaka izmjena firewalla ide uz tvoju potvrdu.
3. **Privremena adresa:** ime servera koje daje Hostinger (`srvXXXXXX.hstgr.cloud`, hPanel → VPS → Pregled).
   Ono već pokazuje na IP servera, pa za probnu objavu ne treba dirati DNS.

## Prvo pokretanje

```sh
git clone https://github.com/myNameIsVladan/Vladan_branding_sajt.git /opt/vladan-sajt
cd /opt/vladan-sajt/server
cp .env.example .env      # pa upisati SITE_ADDRESS i ACME_EMAIL
docker compose up -d --build
docker compose logs -f caddy   # treba da piše "certificate obtained successfully"
```

Build traje nekoliko minuta (Next.js + fontovi sa Google Fonts, koji se preuzimaju pri buildu).

## Nova verzija

```sh
cd /opt/vladan-sajt/server && ./objavi.sh
```

Skripta povuče kod, napravi novu sliku i zamijeni kontejner (kratak prekid od par sekundi).

## Probna objava i pretraživači

Probna adresa šalje `X-Robots-Tag: noindex, nofollow`, pa je Google ne indeksira.
`/lab` u produkciji vraća 404.

## Lansiranje na vladandjurovic.me (kasnije, uz tvoje „da“)

1. U `Caddyfile` otkomentarisati blokove `vladandjurovic.me` i `www.vladandjurovic.me`.
2. `docker compose up -d` (Caddy učita novi fajl), pa provjeriti da sluša port 80.
3. Tek tada DNS: A zapisi `@` i `www` na IP servera (izmjena DNS-a ide uz potvrdu).
4. Caddy sam dobije sertifikat čim DNS proradi. Probnu adresu poslije možemo ugasiti.

## Korisno

- Stanje: `docker compose ps`, logovi: `docker compose logs -f sajt`
- Restart: `docker compose restart sajt`
- Volume `caddy_data` čuva sertifikate. Ne brisati ga, jer Let's Encrypt ima ograničenje koliko se puta sertifikat smije tražiti.
- `server/.env` je samo na serveru i ne commituje se.
