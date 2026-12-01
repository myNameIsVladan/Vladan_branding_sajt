# Faza 12 · Lansiranje

**Sajt je lansiran 1. 12. 2026.** na https://vladandjurovic.me, uz tvoje „da“.

## Šta je urađeno pri lansiranju

- **DNS:** A zapis `@` `2.57.91.91` → `89.116.139.39`. TTL je 60 s (Hostinger ne prima kraći od 60; ranije 50). Ostali zapisi su nepromijenjeni.
- **Kod:** `server/lansiranje.py --primijeni`, commit `fc19d92`, `sh server/objavi.sh`.
- **Caddy:** uključeni `vladandjurovic.me` i `www`; certifikati izdati. Stara postavka: `/docker/caddy/Caddyfile.prije-lansiranja`.
- **Telegram i dashboard:** prebačeni na glavni domen; inbox iz dashboarda dobija odgovor 200.
- **Provjereno:** svih 12 stranica iz mape sajta odgovara 200 bez `noindex`, preusmjerenja sa `http` i `www`, 404, `robots.txt`, slika za dijeljenje, analitika; u pregledaču na početnoj nema grešaka u konzoli.
- **Poslije lansiranja:** probni upit i poruka u chat rade (tvoja provjera, 1. 12.). Mejl u oba smjera poslije lansiranja nije posebno potvrđen.
- **Prijava Agenciji (član 27):** po tvojoj odluci sajt je lansiran prije nje; nije poslata.

**Od sada `sh server/objavi.sh` mijenja pravi sajt.** Proba (`proba.vladandjurovic.me`) pokazuje isti servis i nije zasebno okruženje.

Ostatak dokumenta je spisak kakav je bio prije lansiranja. Kasnije izmjene istog dana (chat, rokovi, evidencija kontakata, brisanje preko Telegrama) su u [CLAUDE.md](CLAUDE.md), gdje je i aktuelan spisak otvorenog.

## Stanje domena (provjereno 1. 12. 2026.)

| Adresa | Sada |
|---|---|
| `vladandjurovic.me` | A zapis `2.57.91.91` (Hostinger); sa ovog računara ne odgovara. Arhiva od 28. 11. pokazuje Hostingerovu stranicu „Parked Domain“ |
| `www` | CNAME na `vladandjurovic.me`, pa prati glavni zapis |
| `proba`, `analitika` | `89.116.139.39` (naš server) |
| `hermes` | nema A zapisa |
| Serveri imena | `hyperion.dns-parking.com`, `atlas.dns-parking.com` |
| Mejl (MX) | Google Workspace. **Ne dira se.** |

Caddy na serveru već drži portove 80 i 443, a blokovi za glavni domen su zakomentarisani u `server/caddy/Caddyfile`.

## 1. Odluke i poslovi koji su tvoji

**Tvoje odluke od 1. 12. (poslije jutarnjeg izvještaja):**
- Research i Career ostaju na sajtu kako sada piše.
- Registracija djelatnosti za sada ostaje ovako.
- Tekst na /privatnost (i pravni osnovi) ostaje kako je napisan; mijenja se ako ga nekad pregleda pravnik. Pravno i dalje nije provjeren.
- Ciljno tržište: Crna Gora, region i šire.
- Cloudflare: da, poslije lansiranja.
- OpenAI automatsko dopunjavanje ostaje.
- Koraci u sočivu ostaju gdje su.

- [ ] **Privatnost i pravni dio:** pripremljeno 1. 12. (noću), ali **nije pravno provjereno**. Ostaje nacrt dok ne uradiš ovo:
  - **Pravnik i knjigovođa:** pošalji im [pitanja](pravno/pitanja-za-pravnika.md). Najvažnija su registracija djelatnosti i iznošenje podataka.
  - **Obavještenje Agenciji (član 27):** zakon traži da se prije uspostavljanja automatske zbirke podataka obavijesti Agencija. Ovo ranije nije bilo na spisku. Podaci su pripremljeni u [evidenciji zbirki](pravno/evidencija-zbirki.md).
  - **Šablon ugovora o obradi:** [nacrt](pravno/ugovor-o-obradi-podataka.md) je napravljen; oznaka „šablon ugovora“ je uklonjena sa stranice.
  - **Stranica /privatnost:** dodat je odjeljak „Pravni osnov i da li morate dati podatke“ (član 20) i rečenica o mlađima od 18 u chatu, na oba jezika. Oznaku „Nacrt“ ukloni tek poslije pregleda.
  - **Brisanje kopija:** mejl i Telegram brišeš ručno ([mjesečni spisak](pravno/evidencija-zbirki.md)). Brisanje iz baze radi automatski: oba noćna posla u Supabase su aktivna, po jedno pokretanje 30. 11., bez greške.
  - **Rok:** na zahtjev posjetioca odgovara se najkasnije za 15 dana, a o ispravci ili brisanju se obavještava u roku od 8 dana (čl. 43 i 44).
- [x] **Chat:** bazu znanja i granice agenta ([SOUL.md](server/hermes-webchat/SOUL.md)) potvrdio si 1. 12. Prije prvog klijenta za „Izvještaje i predloge“ treba šablon ugovora o obradi podataka (stavka iznad).
- [x] **OpenAI:** uslovi su pročitani 1. 12. (sažetak niže). Po tvojoj odluci (1. 12.) automatsko dopunjavanje ostaje, a ograničenje po zemljama se ne uvodi:
  - **Automatsko dopunjavanje:** mjesečni limit dopune je 10 $, a i kad bi posrednik svaki dan potrošio svih 250 odgovora, trošak bi po dosadašnjoj cijeni odgovora (oko 0,0004 $) bio oko 3 $ mjesečno. Krediti ističu poslije godinu dana i ne vraćaju se.
  - **Zemlje:** uslovi (16.12) dozvoljavaju pristup uslugama samo iz podržanih zemalja (Crna Gora je na spisku), a chat na javnom sajtu može otvoriti svako. Sada ništa ne blokiramo.
- [x] **Fotografija „za radom“:** po tvojoj odluci (1. 12.) sadašnja slika ide i uživo, sa oznakom da je privremena. Zamijenićeš je kad snimiš pravu.
- [x] **Generator faktura i Mojito:** dodata dugmad za demo (1. 12.). Generator počinje prijavom. Linkovi ka kodu nijesu dodati.
- [x] **Luka Glavčić:** po tvojoj odluci (1. 12.) dugme za sada ostaje, iako pregledna verzija ima dijelove označene kao primjer.
- [x] **/hermes:** usklađeno sa serverom 1. 12. (raspored po `pai_conversation.py`, bez tvrdnje o tvrdom limitu; po tvojoj kasnijoj odluci piše 6 postavljenih i 4 u pripremi). Tvrdnje o tome kako Chief provjerava rad i o nivoima dozvola nijesu provjerene sa servera.
- [x] **Research i Career:** po tvojoj odluci (1. 12.) ostaju prikazani kao postavljeni. Napomena: na serveru nijesam našao dokaz da redovno rade (nemaju zakazanih poslova, Research ima jednu sesiju od 26. 11., Career nijednu).
- [x] **LinkedIn:** po tvojoj odluci (1. 12.) ostaje sadašnja adresa profila.
- [x] **Mejl:** poruke na `kontakt@` i `contact@` stižu (tvoja provjera, 1. 12.).
- [ ] **Stari Webflow sajt:** na domenu ga nema bar od 28. 11. (parking stranica), pa preusmjeravanje po svemu sudeći ne treba. Ostaje da u Webflow nalogu odlučiš gasiš li ga; nalog nijesam otvarao.
- [ ] **Cloudflare (zaštita od DDoS-a):** po tvojoj odluci (1. 12.) uvodi se poslije lansiranja, kao zaseban korak ([plan i DNS zapisi](faza-12-cloudflare.md)).

### OpenAI uslovi, sažetak (pročitano 1. 12. 2026.)

Pročitano: [Usage Policies](https://openai.com/policies/usage-policies/) (od 20. 11. 2026.), [Services Agreement](https://openai.com/policies/services-agreement/) (veći dio), [Service Terms](https://openai.com/policies/service-terms/), [DPA](https://openai.com/policies/data-processing-addendum/), [podržane zemlje](https://developers.openai.com/api/docs/supported-countries), [uslovi za kredite](https://openai.com/policies/service-credit-terms/). Ovo je sažetak, ne pravno tumačenje. Terms of Use nijesam čitao.

- Na pročitanim stranicama nijesam našao zabranu ovakvog chata. DPA se primjenjuje samim korišćenjem API-ja kad se obrađuju lični podaci.
- Ti obavještavaš posjetioce i obezbjeđuješ potrebne saglasnosti (Services Agreement 3.2, DPA 3.1).
- Maloljetnici samo uz saglasnost roditelja ili staratelja (3.3 c); rečenica je dodata na /privatnost.
- Na pročitanim stranicama nema opšte obaveze da se za tekstualni chat kaže da je AI, ali su zabranjeni obmana i lažno predstavljanje. Chat to ionako jasno piše.
- Bez tvog izričitog pristanka sadržaj se ne koristi za treniranje (4.2). Za tačnost odgovora odgovaraš ti (4.3).

### Odakle su podaci o privatnosti (1. 12. 2026.)

- OpenAI API: [your data](https://developers.openai.com/api/docs/guides/your-data) (bez treniranja bez odobrenja, zapisi do 30 dana), [ugovor o obradi](https://openai.com/policies/data-processing-addendum/).
- [Resend DPA](https://resend.com/legal/dpa), [Google DPA](https://cloud.google.com/terms/data-processing-addendum) (pročitan djelimično), [Cal.com privatnost](https://cal.com/privacy). Da li su ti ugovori za tvoj nalog prihvaćeni, nije provjereno.
- Server: Holandija (javni podaci o IP adresi). Supabase: Frankfurt (iz faze 7). Telegram: nije provjeravano.
- Zakon: [prečišćeni tekst 77/24](https://www.cbcg.me/slike_i_fajlovi/fajlovi/fajlovi_brzi_linkovi/propisi/zakoni/ostali_zakoni/zakon_o_zastiti_podataka_o_licnosti_prec_tekst_77-24.pdf), kontakt Agencije sa [azlp.me](https://www.azlp.me/me/kontakt). U vijestima se pominje prijedlog novog zakona.
- Tehnički zapisi agenta (`webchat/logs/agent.log`) čuvaju početke poruka i ne brišu se poslije 7 dana; tekst to sada kaže. Moguće je dodati noćno brisanje starih redova.

## 2. Provjere prije lansiranja

- [x] **Pravi telefon:** radi (tvoja provjera, 1. 12.).
- [x] **Safari:** radi (tvoja provjera, 1. 12.).
- [x] **Upitnik do kraja:** pravi probni upit prošao 1. 12. (baza, mejl potvrde, Telegram). Dodata je i kopija upita na `kontakt@`, koja je stigla.
- [x] **Zakazivanje razgovora** preko Cal.com: radi (tvoja potvrda, 1. 12.).
- [x] **Cal.com, najmanje 24 sata unaprijed:** provjereno na javnoj stranici 1. 12.

## 3. Dan lansiranja (radim ja, uz tvoje „da“)

Pripremljeno i provjereno unaprijed: `python server/lansiranje.py` pokazuje izmjene koda (ništa ne upisuje bez `--primijeni`), a buduća Caddy postavka je na serveru prošla `caddy validate` na privremenoj kopiji.

1. **DNS:** prije izmjene pokazujem staru i novu vrijednost i čekam potvrdu. Mijenja se **samo A zapis `@`: `2.57.91.91` → `89.116.139.39`** (TTL je 50 s). `www` je CNAME i prati ga. MX, TXT i ostalo se ne diraju.
2. **Kod:** `python server/lansiranje.py --primijeni`, pregled `git diff`, commit, `sh server/objavi.sh`.
3. **Caddy**, čim DNS pokaže novu adresu (kopija stare postavke, upis, provjera, učitavanje):
   `ssh root@89.116.139.39 'cd /docker/caddy && cp Caddyfile Caddyfile.prije-lansiranja && cat /opt/vladan-sajt/server/caddy/Caddyfile > Caddyfile && docker exec caddy-caddy-1 caddy validate --adapter caddyfile --config /etc/caddy/Caddyfile && docker exec caddy-caddy-1 caddy reload --config /etc/caddy/Caddyfile'`
   Ako provjera ne prođe: `cat Caddyfile.prije-lansiranja > Caddyfile`. Isti Caddy služi i Hermes i analitiku.
4. **Provjera:** HTTPS certifikat, sve stranice na oba jezika, 404, preusmjerenje sa `www`, da **nema** zaglavlja `noindex`, mapa sajta, slike za dijeljenje, upitnik i chat, mejl u oba smjera.
5. **Telegram i dashboard:** na serveru `cd /opt/vladan-sajt/server && sh telegram-webhook.sh https://vladandjurovic.me`; na računaru `sh server/hermes-dashboard/instaliraj.sh https://vladandjurovic.me`.
6. **Proba:** odlučiti da li se gasi ili ostaje (sa `noindex`).

Povratak ako nešto ne valja: vratiti A zapis `@`, kopiju Caddy postavke, prethodni commit i Telegram webhook na probnu adresu.

## 4. Poslije lansiranja

- [x] Google Search Console (1. 12.): domen je potvrđen, mapa sajta poslata i indeksiranje zatraženo (tvoja potvrda). Za potvrdu je dodat drugi TXT zapis `google-site-verification=jkAJgH…` na `@`; ne brisati ga. Da li je Google stranice indeksirao, provjeriti za nekoliko dana.
- [x] PageSpeed na pravom domenu (1. 12., pagespeed.web.dev, Lighthouse 13.6.0, po jedno mjerenje). Pristupačnost, dobre prakse i SEO su **100** na svim izmjerenim stranicama (SEO provjeren na svakoj od njih).

  | Stranica | Brzina | LCP | Blokiranje |
  |---|---|---|---|
  | Početna, telefon | 94 | 2,0 s | 10 ms |
  | Početna, engleski, telefon | 99 | 1,1 s | 20 ms |
  | /radovi, telefon | 89 | 3,6 s | 20 ms |
  | Stara Varoš, telefon | 88 | 3,8 s | 60 ms |
  | /hermes, telefon | 99 | 1,1 s | 30 ms |
  | /privatnost, telefon | 99 | 1,1 s | 20 ms |
  | Početna, računar | 98 | | |
- [ ] Pregled analitike (Umami) i potrošnje OpenAI poslije nekoliko dana.
- [x] Naslovi i opisi: po tvojoj odluci (1. 12.) ne mijenjaju se ([prijedlog](faza-12-pretraga.md) ostaje samo kao bilješka).
- [ ] Linkovi na mrežama.
- [ ] Studija Luka Glavčić kad redizajn bude uživo.

## Zaseban posao na serveru (nije uslov za lansiranje)

**Urađeno 1. 12. (uz tvoje odobrenje):** SSH prijava lozinkom je isključena, a `fail2ban` je instaliran i uključen. `root` ni ranije nije mogao da se prijavi lozinkom, a drugog naloga za prijavu nema. Detalji i povratak su u [server/README.md](server/README.md).
