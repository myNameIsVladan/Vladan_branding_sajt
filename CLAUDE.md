# Vladan branding sajt

Lični brend i sajt Vladana Đurovića: „sajt + automatizacija“ za male biznise.

**Kako čitati:** ovdje je trenutno stanje i pravila. Ako se drugi dokument ne slaže, važe ovaj fajl i kod. Dokumenti `faza-*.md`, `plan-sajta.md`, `dizajn/` i [istorija.md](istorija.md) opisuju kako se do toga došlo i mogu biti zastarjeli. Kad se nešto promijeni (funkcija, servis, rok, pravilo, objava), **isti dan se ažurira ovaj fajl**.

## Stanje (1. 12. 2026.)

- **Sajt je lansiran i radi:** https://vladandjurovic.me (crnogorski) i `/en` (engleski). `proba.vladandjurovic.me` je **isti servis** (sa `noindex`), nije zasebno okruženje.
- Rade: upitnik, live chat sa AI asistentom, zakazivanje (Cal.com), Telegram bot sa komandama i brisanjem, automatsko brisanje po rokovima, Google tabela kontakata, analitika (Umami).
- Koja je verzija objavljena: `ssh root@89.116.139.39 cat /opt/vladan-sajt/VERZIJA`, pa uporediti sa `git log`.
- GitHub: `myNameIsVladan/Vladan_branding_sajt`, **privatan**, grana `main`.

## Pravila

- Vladanu se piše na crnogorskom (latinica), jednostavno i po koracima.
- **Objava samo uz Vladanovu izričitu potvrdu.** `sh server/objavi.sh` mijenja **pravi sajt** i šalje samo zadnji commit (`sajt/` i `server/`). Izmjene se prije toga provjeravaju lokalno.
- „Commit“ i „push“ (GitHub) nijesu objava na sajt. Commit i push samo kad Vladan traži.
- **Baza je prava.** Izmjene šeme i brisanje samo uz potvrdu; prije brisanja pokazati tačan spisak.
- Tajne (.env, ključevi, tokeni) ne idu u git ni u chat. Vladan ih sam upisuje.
- Sajt je dvojezičan; **novi tekst uvijek ide na oba jezika**.
- Bez izmišljenih rezultata, izjava i tvrdnji o saradnji. Stara Varoš, Generator faktura i Mojito predstavljaju se neutralno. Na sajtu nema cijena i ne pominju se poslodavci. Vladan radi i samo sajtove, i samo automatizacije, i oboje, a i web aplikacije i alate po mjeri (1. 12. 2026. dodato u hero, opis za Google, usluge, „O meni“ i `SOUL.md`).
- Vizuelne odluke: pokazati opcije prije izbora. Alati se dogovaraju sa Vladanom, ne biraju se sami.
- Mejl na sajtu: `kontakt@vladandjurovic.me` (crnogorski), `contact@vladandjurovic.me` (engleski, i mejl potvrde na engleskom). Aliasi sandučeta `vladan@` na **Google Workspace** (MX `SMTP.GOOGLE.COM`).
- **Hostinger MCP** (`hostinger` u `.mcp.json`, prijavu radi Vladan): prije svake izmjene DNS-a, mejla ili firewalla i prije brisanja pokazati tačnu izmjenu i sačekati potvrdu. Ništa se ne kupuje ni produžava bez izričitog „da“. MX i TXT zapisi se ne diraju (među njima su potvrde za Google).
- Aplikaciju iz Hermes repoa (`C:\Users\Vladan\Desktop\agenti_za_produktivnost`) ne pokretati bez Vladana: `.env` vodi na pravu bazu i Telegram bota.

## Brend i izgled

- Strategija, publika, usluge i glas: [brend-brief.md](brend-brief.md). Vizuelni pravac „Čovjek iza sistema“: [vizuelni-pravac.md](vizuelni-pravac.md).
- **Paleta A:** papir `#F3F1EB`, tinta `#141414`, limeta `#C6F432`, tamne sekcije `#171A12`. Na svijetloj pozadini limeta nikad nije boja teksta, već samo podloga sa tamnim tekstom.
- **Fontovi:** VD Sans (smanjeni Mona Sans, lokalni fajl) za naslove i tekst; Instrument Serif (kurziv) i JetBrains Mono preko `next/font` (serviraju se sa našeg domena).
- **Logo: samo ime i prezime, bez znaka, font Mona Sans** (28. 11. 2026). Treće skice, sa imenom u dva reda i kombinacijama boja, su u [logo-skice-3.html](logo-skice-3.html). Vladanu se sviđaju F4 (prezime u limeti) i F6 (prezime kao obrub). Dorade su u [logo-skice-4.html](logo-skice-4.html): G0 je F4 malim slovima, G1/G2 su F4 velikim slovima (limeta traka ide ispod imena i ne prelazi preko njega), H1–H3 su F6 sa limeta rubom. **Konačni logo je G0** (F4 malim slovima): „Vladan / Đurović“, Mona Sans 850 / 110 %, a prezime je na limeta traci (svijetlo) ili u limeta slovima (tamno). Traka ima jednak razmak gore i dolje, a računa se prema stvarnoj visini slova (skripta `bars()` u logo-skice-4.html). Finalni fajlovi su u `logo/` (pregled: `logo/pregled.html`), a generator u `logo/izvor/make_logo.py` (fontTools; pozicije slova se mjere u Chromeu sa istim font fajlom, `measure.html`). Font za sajt je `fonts/MonaSans[wdth,wght].ttf`.
- **Potpis (29. 11. 2026):** pravi ga Claude, a ne Vladan rukom. Stil je P2, font Birthstone Bounce (OFL, `fonts/BirthstoneBounce-Medium.ttf`), nagnut −4° i sa crtom ispod. Fajlovi su u `potpis/` (`currentColor` verzija za sajt), a generator je `potpis/izvor/make_potpis.py` (fontTools; pozicije slova se mjere u Chromeu, `potpis/izvor/measure.html`). Fotografija za radom ostaje privremena slika `dizajn/assets/kolaz-za-radom-privremeno.jpg` dok Vladan ne pošalje pravu.
- **Tamna tema je početna za sve (1. 12. 2026, Vladanova odluka).** Svijetla je samo kad je posjetilac izabere. Pri promjeni jezika `<html>` se pravi iznova, pa izbor vraća `ThemeToggle` (`useLayoutEffect`); pravilo mora biti isto kao u `THEME_SCRIPT` (`lib/site.ts`). Unaprijed se učitava tamni portret.

## Sajt i kod

**Next.js 16 + React 19**, TypeScript, Tailwind 4, shadcn, GSAP, Lenis, next-intl, MDX. Kod je u `sajt/`. Prije pisanja koda pročitati `sajt/AGENTS.md`, jer ova verzija Next.js-a ima izmjene.

| Šta | Gdje |
| --- | --- |
| Stranice: `/`, `/radovi`, `/radovi/stara-varos`, `/radovi/fitness-coaching`, `/hermes`, `/privatnost`, `/hvala`, 404 | `app/[locale]/` (spisak: `lib/routes.ts`) |
| Sekcije početne, header, meni, footer, chat | `components/home/`, `components/site/`, `components/chat/` |
| Tekstovi | `messages/cnr.json`, `messages/en.json`, `content/` (studije, hermes, privatnost) |
| Radovi, Cal.com adresa, analitika | `lib/site.ts` (`WORKS`, `CALL_URL`, `ANALYTICS`) |
| API: `upit`, `chat` (`admin`, `kraj`, `link`, `zakazivanje`), `telegram`, `odrzavanje`, `cal` | `app/api/` |
| Stranica za Vladanov odgovor u chatu | `app/odgovor/` |
| Logika: upit i klijenti, chat, tabela kontakata, brisanje | `lib/inquiry/`, `lib/chat/`, `lib/contacts/`, `lib/admin/` |

- `cnr` je bez prefiksa, `en` na `/en` (`proxy.ts`, `i18n/`). Svaka stranica i layout pod `[locale]` mora pozvati `setRequestLocale(locale)` (zbog `cacheComponents`).
- Tokeni i stilovi su u `app/globals.css` (`.wrap`, `.lbl`, `.btn`, `.hdr`, `.mn`…), fontovi u `app/fonts.ts`, GSAP krivulje u `lib/gsap.ts`.
- `/lab` je probna stranica i u produkciji vraća 404.

### Pravila koja se lako pokvare
- **Pokret i stranica /radovi:** animacije su u `sajt/components/motion/`: `PageMotion` je posljednje dijete svakog `<main>` (upiti samo kroz taj `<main>`, jer Next drži stare stranice sakrivene), a `Curtain` je u layoutu. Početna stanja postavlja samo JS, pa je bez pokreta sve vidljivo. Linije koje prate skrol pomjeraju se transformom na samom elementu. Dodata je i stranica **/radovi** (`components/pages/all-works.tsx`); novi rad se upisuje u `WORKS` (`lib/site.ts`) i `Home.works.items` u oba jezika.
- **Nova stranica** se upisuje u `PAGES` (`sajt/lib/routes.ts`), inače `proxy.ts` vraća 404. Metapodatke pravi `pageMetadata()` (`lib/seo.ts`), a sliku za dijeljenje `node og/izvor/make_og.mjs`.
- **Slike** su WebP. Slika rada ima i `-720.webp` varijantu (`workSrcSet`).
- **Animacije** ispod prvog ekrana pripremaju se kroz `whenNear()` (`lib/near.ts`), ne pri učitavanju. Uvod na vrhu stranice je u CSS-u.
- U heroju se tokom animacije ne mjeri DOM (veličina se pamti u `layout()`), a pikseli se čitaju sa platna sa `willReadFrequently`.
- Matcher u `proxy.ts` mora imati dvije kose crte (`.*\\..*` u fajlu); poslije izmjene provjeriti statuse svih stranica.
- **Klijentu idu samo neki prevodi:** kad `"use client"` komponenta (ili ono što ona uvozi) zatraži novi dio, upisuje se u `sajt/i18n/client-messages.ts`, inače se na sajtu vidi naziv ključa.
- **Font sajta** je smanjen (`sajt/app/fonts/VDSans.woff2`, ime nije „Mona“ zbog rezervisanog imena): težine 400–900, širine 100–112 %, latinica. Za drugo se mijenja i pokreće `fonts/izvor/make_web_font.py` (treba `fonttools` i `brotli`).
- **Portret u heroju** se traži unaprijed (`PORTRAITS` u `hero.tsx`); uslovi tu i u `hero.css` mijenjaju se zajedno. Snimci telefona u studijama su široki 480 px, a slika detalja ima i `-720.webp`.
- **Odlaganje GSAP-a na podstranicama je isprobano i vraćeno** (1. 12. 2026): kad se traži prije glavne slike, Lighthouse računa kasniji glavni sadržaj, a kad čeka učitavanje stranice, raste blokiranje. Dokazivog dobitka nije bilo.
- **SEO na probi je 69 namjerno:** Caddy šalje `x-robots-tag: noindex`, da Google ne indeksira probu. Bez toga je 100 (lokalno provjereno); na glavnom domenu tog zaglavlja nema.
- **Slike i logo** pregledač čuva sedam dana (`next.config.ts`): zamijenjena slika koja treba da se vidi odmah dobija novo ime.

### Pokretanje i provjera
- Instalacija: `npm install --prefix sajt`. Razvoj: preview „sajt“ iz `.claude/launch.json` (http://localhost:3000).
- Prije commita: u `sajt/` pokrenuti `npx tsc --noEmit`, `npm run lint`, `npm run build`.
- Automatski testovi **nijesu u repou**. Chat i API-ji se probaju lokalno sa lažnim servisima (vidi „Server i provjere“ niže).
- Pregled u aplikaciji pauzira animacije i WebGPU kad je sakriven; animacije se provjeravaju u pravom Chromeu.

### Biblioteke za komponente i ideje (Vladanova odluka)
Za novu sekciju prvo se traži gotov element ovdje, pa se prilagodi paleti A i fontu.
- **Aceternity UI**: `npx shadcn@latest add @aceternity/<ime>` (iz `sajt/`). Pretraga: `npx shadcn@latest search @aceternity -q "<pojam>"`.
- **React Bits**: `npx shadcn@latest add @react-bits/<Ime>-TS-TW` (uvijek TypeScript + Tailwind varijanta). Pretraga: `npx shadcn@latest search @react-bits -q "<pojam>"`.
- **Shaders (shaders.com)**: npm paket `shaders`, uvozi se iz `shaders/react`. Uputstvo je u skillu `sajt/.claude/skills/shaders`. Pretraga gotovih efekata: `npx shaders search "<izgled>"`. Instalacija gotovih preseta traži Pro nalog.
- MCP serveri (`shadcn`, `shaders`) su u `.mcp.json`. Shaders MCP traži prijavu na Shaders nalog, a nju radi Vladan.

## Servisi i server

| Servis | Za šta | Napomena |
| --- | --- | --- |
| Hostinger VPS `89.116.139.39` (paket APP 2) | sajt, posrednik, Hermes, Umami, jedan zajednički Caddy | SSH samo ključem, `fail2ban`; uputstvo [server/README.md](server/README.md) |
| Supabase, projekat `vladan-sajt` (`eeotogewyuznqlnneeul`, Frankfurt) | `upiti`, `chat_razgovori`, `chat_poruke`, `chat_telegram` | nalog `vladan@`; SQL u `server/supabase/` |
| Resend | mejl potvrde i kopija upita | domen verifikovan |
| Telegram bot | obavještenja i Vladanove komande | webhook `/api/telegram` |
| OpenAI API | odgovori u chatu | ključ samo u Hermes profilu `webchat` |
| Cal.com, https://cal.com/vladan-djurovic-xsjklw/razgovor | zakazivanje 30 min | kvačica i webhook samo na ovom događaju |
| Google Workspace | mejl, kalendar, tabela „Kontakti sa sajta“ | tabela na `vladan@vladandjurovic.me` |
| Umami, https://analitika.vladandjurovic.me | analitika bez kolačića | |
| Hostinger DNS | domen | A `@` pokazuje na VPS; `www` je CNAME |

- Ključevi sajta su samo na serveru u `/opt/vladan-sajt/server/.env.sajt` (imena: `server/.env.sajt.example`). **Lokalnog `.env.sajt` nema.** `sh server/kljucevi.sh` zamjenjuje cijeli serverski fajl lokalnim, pa ga ne pokretati bez punog fajla. Za tabelu i Cal.com: `server/kontakti-kljuc.sh`.
- `server/lansiranje.py` je jednokratna priprema lansiranja i više se ne koristi.

## Chat, upiti i podaci (važeća pravila)

Odluke od 1. 12. 2026, sve objavljeno. Ovaj odjeljak ima prednost nad starijim zapisima (`istorija.md`, plan, dizajn, `faza-*.md`).

### Put upita
Upitnik (7 koraka) → `/api/upit` → istovremeno: Supabase (`upiti`), mejl potvrde klijentu (Resend) i Google tabela; zatim kopija na `kontakt@` i Telegram. Upit je primljen ako je u bazi ILI je stigao Vladanu; inače upitnik nudi slanje mejlom.

### Agent chata
- **Agent chata radi preko OpenAI API-ja (1. 12. 2026), a ne preko Codex prijave:** provajder `openai-api`, model `gpt-6-luna`, `reasoning_effort: medium` (sa `low` je pri svakom pokretanju testa nepotrebno predavao razgovor). Ključ je samo u `.env` profila `webchat`; upisuje ga Vladan sa `server/hermes-webchat/api-kljuc.sh` i nikad ne ide u chat ni u git. Drugi model: `WEBCHAT_MODEL=... sh server/hermes-webchat/postavi.sh`, pa `test_agent.py`. Povratak na Codex: ukloniti `OPENAI_API_KEY` iz tog `.env` i vratiti `config.yaml.codex`.
- Odgovara Hermes profil `webchat` **bez ijednog alata** (`server/hermes-webchat/`, uputstva u `SOUL.md`). Sajt do njega ide samo preko posrednika `server/most` (Unix soket); Hermes API ključ nikad ne ide sajtu. Profil `client` je druga stvar (traženje klijenata). Poslije izmjene alata ili ažuriranja Hermesa takođe pokrenuti `test_agent.py`.
- U `SOUL.md` je odjeljak „Engleski“ sa nazivima sa engleskog sajta; kad se promijene nazivi usluga u `messages/en.json`, mijenja se i on.
- Inbox u Hermes dashboardu je dodatak `server/hermes-dashboard/webchat-inbox` (`server/hermes-dashboard/instaliraj.sh`). Dugme „Otvori chat“ u Telegramu vodi na `/odgovor` (potpisan link, 24 h; `SITE_URL` u `server/docker-compose.yml`).
- Spam: po adresi najviše 20 AI odgovora na sat i 50 dnevno; Telegram obavještenja su ograničena (`sajt/lib/chat/limits.ts`); Caddy odbija zahtjeve veće od 64 KB. Zaštite od DDoS-a još nema.

### Chat na sajtu
- Hermes odgovara odmah. Vladan preuzima preko „Otvori chat i preuzmi“, `/ja`, Reply na obavještenje ili iz dashboarda. Hermes se vraća ako posjetilac čeka 2 min, a Vladan ćuti 10 min.
- Razgovor se sam zatvara **2 h** poslije posljednje poruke, a **24 h** ako čeka Vladana (`isStale` u `lib/chat/engine.ts`).
- Posjetilac ima dugme **„Završi razgovor“** (dva klika); Vladanu ide tiho obavještenje. Pregledač zaboravlja razgovor tada ili poslije 24 h bez poruke; u bazi ostaje do isteka roka.
- **Mejl se u chatu ne prikuplja** (Vladanova odluka): nema polja, linka ni `/api/chat/mejl`. Uz Hermesovo `[[PREDAJA]]` (ili kad Hermes ne može da odgovori) prikazuje se samo dugme za zakazivanje (Cal.com), jer se ime i mejl upisuju pri zakazivanju. Ko ne želi da zakaže, upućuje se na `kontakt@` / `contact@`. Stari sačuvani mejlovi (`mejl`, `mejl_sacuvan`) i dalje se prikazuju.
- Klik na to dugme upisuje `chat_razgovori.zakazivanje_klik` (`/api/chat/zakazivanje`). Klik **ne znači** da je termin zakazan; to se vidi samo u Cal.com-u.
- `posljednja_poruka` upisuje okidač u bazi (`chat_poruke_zadnja`), a ne kod sajta.

### Rokovi čuvanja
| Šta | Briše se iz baze |
| --- | --- |
| Obični chat | 30 dana od posljednje poruke |
| Važan chat: predat Vladanu, Hermes nije mogao da odgovori, Vladan pisao, klik na zakazivanje ili (stari) ostavljen mejl | 6 mjeseci od posljednje poruke |
| Upit | 12 mjeseci od slanja |
| Upit sa oznakom klijenta (`status = 'klijent'`) | ne briše se |
| Poslije „Saradnja završena“ (`zavrsen`) | 12 mjeseci od tog dana |

- Brisanje radi `pg_cron` (`server/supabase/cuvanje.sql`). Telegram i mejl se čiste **ručno**; bot 1. u mjesecu šalje podsjetnik.
- Kad se mijenjaju rokovi ili šta se prikuplja: SQL, `content/privatnost/` (oba jezika), `pravno/evidencija-zbirki.md`, `MONTHLY_REMINDER` (`lib/inquiry/clients.ts`) i ovaj odjeljak.

### Vladanove opcije
- **Telegram, chat:** `/chatovi` (aktivni, prvo oni koji čekaju; najviše 10; samo gledanje, a dugme „Otvori chat i preuzmi“ preuzima), `/ja` ili `/ja tekst`, `/hermes`, `/kraj`. Bez Reply komande važe za otvoren razgovor sa najnovijom porukom (do 24 h).
- **Telegram, klijenti:** ispod upita dugme „✅ Sarađujemo“, zatim „🏁 Saradnja završena“; `/klijenti`, `/upiti` (zadnjih 10). Bot svakih 6 mjeseci pita da li saradnja traje; bez odgovora ništa se ne briše i pita opet za 30 dana. Upiti nemaju ekran za uređivanje (samo ova dugmad ili Supabase).
- **Telegram, brisanje:** „🗑 Obriši upit“ ispod upita (i u `/upiti`, `/klijenti`), „🗑 Obriši chat“ ispod stavki u `/chatovi`, a za bilo koji chat (i zatvoren) `/obrisi` kao Reply ili `/obrisi <broj>`. Uvijek traži potvrdu. Briše samo iz baze sajta, ne iz Google tabele, Telegrama, mejla ni Cal.com-a (`lib/admin/delete.ts`). Objavljeno 1. 12. 2026 (`1a3b883`).
- **Pregled svih chatova:** Hermes dashboard (https://upbeat-fern-964029.hostingersite.com, Vladan se sam prijavljuje), kartica „Chat“.

### Server i provjere
- Redovni poslovi: `server/odrzavanje.sh` → `/api/odrzavanje?posao=chat|klijenti|mjesecni`; u crontabu servera (chat na 10 min, klijenti dnevno, mjesečni 1. u mjesecu), log `/var/log/vladan-odrzavanje.log`.
- Telegram webhook mora primati i `callback_query` (`server/telegram-webhook.sh`), inače dugmad ne rade.
- Izmjena `SOUL.md`: `sh server/hermes-webchat/postavi.sh` **odmah mijenja pravi chat**, pa tek uz Vladanovu potvrdu; zatim `test_agent.py` (na serveru, komanda je u zaglavlju fajla). Ako padne, vratiti prethodni `SOUL.md`.
- Novi server ili ista izmjena od nule: redoslijed je u `server/README.md` (SQL prije koda).
- Lokalna proba chata radi se bez pravih servisa (lažni Supabase, Telegram i Hermes), jer je baza prava i sajt lansiran. Pomoćne skripte za to bile su privremene i **nijesu u repou**; lažna baza mora provjeravati i uslov katanca `ai_zakljucan_do`, inače daje dupli Hermesov odgovor.
- Testni podaci na pravoj bazi brišu se samo uz Vladanovu potvrdu tačnog spiska.

### Evidencija kontakata (Google tabela, 1. 12. 2026)
**Objavljeno i uključeno 1. 12. 2026** (verzija `88af9a5`). Uživo provjereno: upit, zakazivanje, pomjeranje i otkazivanje mijenjaju isti red. Tabela je „Kontakti sa sajta“, list „Kontakti“, na `vladan@vladandjurovic.me` (pregledač u aplikaciji ima i drugi Google nalog, pa provjeriti koji je izabran). Skripta ima `@OnlyCurrentDoc`. Cal.com webhook je **samo na događaju „razgovor“**; kvačica je na istom događaju. Ključevi (`KONTAKTI_URL`, `KONTAKTI_KLJUC`, `CAL_WEBHOOK_SECRET`) su samo u `.env.sajt` na serveru, upisuju se sa `server/kontakti-kljuc.sh`; lokalnog `.env.sajt` nema, pa `server/kljucevi.sh` ne pokretati bez punog fajla (zamijenio bi serverski). Uputstvo: [server/klijenti-tabela/README.md](server/klijenti-tabela/README.md). Javni događaj „15 min meeting“ nema kvačicu ni webhook.
- Upit i Cal.com poziv (`/api/cal`, potpisan webhook) upisuju se u tabelu, jedan red po mejlu (`server/klijenti-tabela/Kod.gs`, `sajt/lib/contacts/sheet.ts`). Sajt ne dira Vladanove kolone. Novi red samo uz saglasnost; raniji upiti se ne prenose.
- Rok **5 godina od posljednjeg kontakta važi samo za tabelu**, briše se ručno. Ostali rokovi se ne mijenjaju.
- **Jedna obavezna kvačica** (upitnik i Cal.com forma, identifikator `saglasnost`) obuhvata čuvanje, odgovor i kasnije javljanje. To je Vladanov izbor, iako je upozoren da takva saglasnost za kasnije ponude vjerovatno ne važi; pitanje je u `pravno/pitanja-za-pravnika.md`. U chatu nema obavještenja, jer se tamo mejl ne prikuplja.
- Kad se mijenja tekst kvačice: `messages/*.json`, pitanje u Cal.com-u i `CONSENT_VERSION` (`lib/contacts/sheet.ts`).

## Besplatna provjera sajta (`/provjera-sajta`, napravljeno 8. 12. 2026, ISKLJUČENO)

Posjetilac upiše adresu sajta i mejl; `/api/provjera` to prosljeđuje Vladanovoj aplikaciji za klijente (repo `vladan-hq`), koja pravi lead i izvještaj. Sajt ništa ne čuva. U produkciji stranica i API vraćaju 404 dok je `SITE_CHECK_ENABLED = false` (`lib/site.ts`); lokalno su uključeni. Nema je u meniju, mapi sajta ni pretrazi (`noindex`).

**Prije uključivanja:** (1) aplikacija radi na serveru, (2) `HQ_PROVJERA_URL` i `PORTFOLIO_PROVJERA_TOKEN` u `.env.sajt` (upisuje Vladan), (3) Vladan odluči rok čuvanja i on se doda u `content/privatnost/` (oba jezika) i `pravno/evidencija-zbirki.md`, (4) odluka o linku u meniju ili footeru.

## Otvoreno

- **Tri nova rada (23. 12. 2026):** Frizeraj (sa studijom `/radovi/frizeraj`), Butik u pet stilova i Dental Studio (sa studijom `/radovi/dental-studio`; animacije na skrol su `components/study/scroll-frames.tsx`). Demo sajtovi su na GitHub Pages (repozitorijumi `butik-prodavnice-demo` i `dental-studio-demo`), logo i Instagram materijal u `frizeraj-brend`. Peja je odobrio fotografije mušterija na Instagram objavama u studiji.
- **Pravno (ništa nije pravno provjereno, nacrti su u `pravno/`):** pregled pravnika, registracija djelatnosti, iznošenje podataka, prijava Agenciji (čl. 27, nije poslata; sajt je lansiran prije nje po Vladanovoj odluci). Na `/privatnost` ostaje „Nacrt“ do pregleda. Posebno pitati za jednu obaveznu kvačicu za kasnije javljanje i rok od 5 godina.
- **Cloudflare** poslije lansiranja, kao zaseban korak uz potvrdu ([faza-12-cloudflare.md](faza-12-cloudflare.md)).
- Pregled analitike i potrošnje OpenAI; provjera da li je Google indeksirao stranice; linkovi na mrežama.
- Studija Luka Glavčić kad redizajn bude uživo; prava fotografija „za radom“; odluka o starom Webflow nalogu.
- Cal.com ima i javni događaj „15 min meeting“ bez kvačice i webhooka; predloženo je da se isključi ako se ne koristi.
- **Još nije potvrđeno uživo (stanje 1. 12. uveče):** prave Telegram komande i dugmad osim brisanja upita (to je Vladan potvrdio 1. 12.: upit obrisan dugmetom, sve radilo; brisanje chata i ostale komande nijesu posebno potvrđene); prvo noćno brisanje po novim pravilima; dnevni i mjesečni posao po rasporedu (posao za chat se pokreće sam svakih 10 min).
- Detaljan spisak lansiranja: [faza-12-lansiranje.md](faza-12-lansiranje.md).
