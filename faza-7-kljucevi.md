# Faza 7 · Ključevi za slanje upita (Vladanova lista)

> **Istorijski dokument.** Lokalnog `server/.env.sajt` više nema; `sh server/kljucevi.sh` ne pokretati bez punog fajla, jer zamjenjuje sve ključeve na serveru. Trenutno stanje: [CLAUDE.md](CLAUDE.md).

Kod je spreman. Dok ključevi ne budu na serveru, upitnik na kraju kaže „Upit nije poslat“ i nudi slanje mejlom.

**Faza 7 je zatvorena 30. 11. 2026:** probni upit je prošao (baza, mejl potvrde, Telegram, /hvala).

**Pravilo:** ključeve ne šalji u chat i ne upisuj ih u fajlove projekta. Idu samo u jedan fajl na serveru.

## 1. Supabase (baza za upite) · urađeno 30. 11. 2026.

Projekat `vladan-sajt` (Frankfurt, besplatan plan) je na nalogu `vladan@`. Tabela `upiti` i noćno brisanje
su napravljeni iz [server/supabase/upiti.sql](server/supabase/upiti.sql); provjereno da javni ključevi nemaju pristup.
Supabase savjetnik javlja samo „RLS Enabled No Policy“, što je ovdje namjerno.

- [ ] **Project URL** za `.env.sajt`: `https://eeotogewyuznqlnneeul.supabase.co`
- [ ] **Secret key** (`sb_secret_…`): kopiraj ga sam sa https://supabase.com/dashboard/project/eeotogewyuznqlnneeul/settings/api-keys

## 2. Resend (mejl potvrde) · DNS zapisi dodati 30. 11. 2026, domen u regiji Irska

- [x] Domen `vladandjurovic.me` je dodat na Resendu.
- [x] DNS zapisi su dodati u Hostinger: TXT `resend._domainkey`, CNAME `rsend` i `send`. Ostali zapisi nisu mijenjani.
  Na Resendu **Enable receiving** ostaje isključeno (poštu prima Google Workspace).
- [ ] Kad domen bude **Verified:** **API Keys → Create**, dozvola samo **Sending access**.

## 3. Telegram bot (obavještenja tebi)

- [ ] U Telegramu **@BotFather → /newbot**. Predlog: poseban bot za sajt, da se ne miješa sa Hermesovim botovima
  (u fazi 8 će primati i tvoje odgovore na chat).
- [ ] Otvori novog bota i pošalji mu bilo koju poruku (npr. „zdravo“). Bez toga bot ne može da ti piše.

## 4. Upis ključeva na server

Ovo radiš poslije prve objave faze 7 na probnu adresu.

**Lakši način:** upiši ključeve u lokalni fajl `server/.env.sajt` (ne ide u git), sačuvaj i pokreni iz korijena repoa
`sh server/kljucevi.sh` (Git Bash). Skripta šalje fajl na server, nalazi Telegram chat ID i ponovo pokreće sajt.
Poslije uspješnog probnog upita obriši lokalni fajl. Ručni način je ispod.

```powershell
ssh root@89.116.139.39
```

Dalje su komande na serveru:

```sh
cd /opt/vladan-sajt/server
cp -n .env.sajt.example .env.sajt
chmod 600 .env.sajt
nano .env.sajt
```

Upiši vrijednosti odmah iza `=`, bez navodnika i razmaka. Sačuvaj sa `Ctrl+O`, `Enter`, `Ctrl+X`.

Za `TELEGRAM_CHAT_ID` prvo upiši token bota, sačuvaj, pa pokreni ovo. Ispisuje samo broj, bez tokena:

```sh
. ./.env.sajt; curl -s "https://api.telegram.org/bot$TELEGRAM_BOT_TOKEN/getUpdates" | grep -o '"chat":{"id":-\?[0-9]*' | head -1
```

Upiši taj broj u `.env.sajt`, pa ponovo pokreni sajt, da pročita ključeve:

```sh
docker compose up -d
```

## 5. Probni upit

- [ ] Na https://proba.vladandjurovic.me popuni upitnik sa **svojim** mejlom.
- [ ] Provjeri: otvorila se stranica `/hvala` sa tri štikle, stigao je mejl (pogledaj i spam), stigla je Telegram poruka,
  a u Supabase tabeli `upiti` postoji novi red.
- Ako nešto ne stigne, javi mi koji korak. Greške se vide ovako (bez ličnih podataka): `docker compose logs sajt | grep upit`

## Kasnije

- **Cal.com:** povezan 30. 11. 2026. (`CALL_URL` u `sajt/lib/site.ts`). Besplatni plan čuva podatke u SAD-u.
- **Privatnost:** prije lansiranja provjeriti mjesta označena na `/privatnost` (lokacije servisa, ugovor o obradi, zakonski rok,
  nadležni organ), najbolje uz pravnika.
