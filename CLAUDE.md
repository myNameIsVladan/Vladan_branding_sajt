# Vladan branding sajt

Lični brend i novi sajt Vladana Đurovića: „sajt + automatizacija“ za male biznise.

## Gdje smo stali (27. 11. 2026.)

- Strategija brenda je potvrđena i zapisana u [brend-brief.md](brend-brief.md): pozicioniranje, publika, usluge, glas, naslov, tekst „O meni“ i izbor radova.
- Reference su stigle i analizirane. Vizuelni pravac („Čovjek iza sistema“), redoslijed sekcija, CTA-ovi, tipografija, animacije i lista za fotkanje su u [vizuelni-pravac.md](vizuelni-pravac.md).
- Platforma: **Next.js + GSAP**. Ostali alati se dogovaraju sa Vladanom, ne biraju se sami.
- Boja: izabrana je **paleta A** iz [palete.html](palete.html): papir `#F3F1EB`, tinta `#141414`, limeta `#C6F432`, tamne sekcije `#171A12`. Na svijetloj pozadini limeta nikad nije boja teksta, već samo podloga sa tamnim tekstom.
- Fotografije Vladan tek šalje. Do tada se koristi privremena figura umjesto portreta.
- **Plan izrade** (sekcije, layout, mapa sajta, faze i poslovi) je u [plan-sajta.md](plan-sajta.md), sa svim odlukama iz 20 pitanja (28. 11. 2026). Sve odluke su donesene, uključujući alate: Tailwind, Lenis, next-intl, MDX, Supabase, Resend, Cal.com, Umami, Hostinger mail i selidbu Hermesa na Hostinger VPS. **Plan je odobren 28. 11. 2026.** Radi se po fazama iz plana, a svaka faza se završava Vladanovim pregledom. Trenutno su u toku faza 0 ([faza-0.md](faza-0.md), Vladanova lista) i faza 1 ([logo-skice.html](logo-skice.html), Vladan bira smjer).
- **Faza 7 (slanje upita), 30. 11. 2026:** forma → `sajt/app/api/upit` → Supabase (nalog `vladan@`, projekat `vladan-sajt`, Frankfurt), Resend (domen verifikovan) i Telegram bot; stranice /hvala, /privatnost (nacrt, ima oznake „provjeriti“) i 404. Ključevi su samo na serveru u `server/.env.sajt` ([faza-7-kljucevi.md](faza-7-kljucevi.md)). **Faza 7 je zatvorena 30. 11. 2026.** Vladanovim probnim upitom na probnoj adresi. Novi ili izmijenjeni ključevi: lokalni `server/.env.sajt` + `sh server/kljucevi.sh`. **Cal.com** (https://cal.com/vladan-djurovic-xsjklw/razgovor) je povezan i provjeren 30. 11. 2026.
- **Faza 8 (live chat), 30. 11. 2026:** napravljena i objavljena na probi. **Faza 8 je zatvorena 30. 11. 2026.** Vladanovim testom ([faza-8-chat.md](faza-8-chat.md)). Telegram komande rade i bez Reply, a dugme „Otvori chat“ vodi na `/odgovor` (potpisan link, 24 h; pri lansiranju promijeniti `SITE_URL` u `server/docker-compose.yml`). Vladan je izabrao da odgovara njegov Hermes preko Codex prijave: deseti profil `webchat` **bez ijednog alata** (`server/hermes-webchat/`, uputstva u `SOUL.md`). Sajt do njega ide samo preko posrednika `server/most` (Unix soket); Hermes API ključ nikad ne ide sajtu. Inbox je dodatak `server/hermes-dashboard/webchat-inbox`. Profil `client` je druga stvar (traženje klijenata). Poslije izmjene `SOUL.md`, alata ili ažuriranja Hermesa pokrenuti `server/hermes-webchat/test_agent.py`. Prije javnog lansiranja provjeriti uslove OpenAI za ovu upotrebu.
- **Izmjena chata, 1. 12. 2026 (Vladanova odluka):** Hermes **odgovara odmah** (nema čekanja od 2 minuta). Vladan preuzima kad otvori chat iz Telegram obavještenja („Otvori chat i preuzmi“, stranica `/odgovor`) ili pošalje bilo koju poruku; posjetilac tada dobija „Vladan je tu i preuzima razgovor.“ Telegram ne javlja da je obavještenje pročitano, zato se kao „pročitano“ računa otvaranje linka. Hermes se vraća samo ako posjetilac čeka 2 min, a Vladan ćuti 10 min. Ovo mijenja raniju odluku iz plana i faze 8.
- **Agent chata radi preko OpenAI API-ja (1. 12. 2026), a ne preko Codex prijave:** provajder `openai-api`, model `gpt-6-luna`, `reasoning_effort: medium` (sa `low` je pri svakom pokretanju testa nepotrebno predavao razgovor). Ključ je samo u `.env` profila `webchat`; upisuje ga Vladan sa `server/hermes-webchat/api-kljuc.sh` i nikad ne ide u chat ni u git. Drugi model: `WEBCHAT_MODEL=... sh server/hermes-webchat/postavi.sh`, pa `test_agent.py`. Povratak na Codex: ukloniti `OPENAI_API_KEY` iz tog `.env` i vratiti `config.yaml.codex`.
- **Zaštita chata od spama (1. 12. 2026):** po adresi najviše 20 AI odgovora na sat i 50 dnevno; Telegram obavještenja po chatu i ukupno ograničena (`sajt/lib/chat/limits.ts`); Caddy odbija zahtjeve veće od 64 KB. Zaštite od DDoS-a još nema; Cloudflare ispred glavnog domena je predlog za lansiranje (traži izmjenu DNS-a i podešavanje prave adrese posjetioca u Caddyju).
- **Tamna tema je početna za sve (1. 12. 2026, Vladanova odluka).** Svijetla je samo kad je posjetilac izabere. Pri promjeni jezika `<html>` se pravi iznova, pa izbor vraća `ThemeToggle` (`useLayoutEffect`); pravilo mora biti isto kao u `THEME_SCRIPT` (`lib/site.ts`). Unaprijed se učitava tamni portret.
- **Faza 9 (engleski), 30. 11. 2026:** urađena i objavljena na probi. **Faza 9 je zatvorena 30. 11. 2026.** Vladanovim pregledom ([faza-9-engleski.md](faza-9-engleski.md)). Novi tekst uvijek ide na oba jezika. U `SOUL.md` je odjeljak „Engleski“ sa nazivima sa engleskog sajta; kad se promijene nazivi usluga u `messages/en.json`, mijenja se i on.
- **Faza 10 (animacije), 30. 11. 2026:** urađena i objavljena na probi. **Faza 10 je zatvorena 30. 11. 2026.** Vladanovim pregledom ([faza-10-animacije.md](faza-10-animacije.md)). Kod je u `sajt/components/motion/`: `PageMotion` je posljednje dijete svakog `<main>` (upiti samo kroz taj `<main>`, jer Next drži stare stranice sakrivene), a `Curtain` je u layoutu. Početna stanja postavlja samo JS, pa je bez pokreta sve vidljivo. Linije koje prate skrol pomjeraju se transformom na samom elementu. Dodata je i stranica **/radovi** (`components/pages/all-works.tsx`); novi rad se upisuje u `WORKS` (`lib/site.ts`) i `Home.works.items` u oba jezika.
- **Faza 11 (kvalitet), 30. 11. 2026:** urađena i objavljena na probi. **Faza 11 je zatvorena 1. 12. 2026.** (Vladanovo „idemo dalje“; Safari nije provjeren i prelazi u fazu 12, [faza-11-kvalitet.md](faza-11-kvalitet.md)). **Sljedeća je faza 12, lansiranje:** spisak je u [faza-12-lansiranje.md](faza-12-lansiranje.md). Pravila koja iz faze 11 slijede:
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
- **Priprema lansiranja (noć 1. 12. 2026):** stanje i otvorene stavke su u [faza-12-lansiranje.md](faza-12-lansiranje.md). `python server/lansiranje.py` pokazuje izmjene koda za glavni domen (upisuje tek uz `--primijeni`, samo uz Vladanovo „da“). Pri lansiranju se u DNS-u mijenja samo A zapis `@` (`www` je CNAME). Pravni nacrti (nijesu pravno provjereni) su u `pravno/`; zakon u čl. 27 traži obavještenje Agencije prije uspostavljanja automatske zbirke. Kad se promijeni šta sajt prikuplja, mijenja se i `pravno/evidencija-zbirki.md`. Prijedlog naslova (`faza-12-pretraga.md`) i Cloudflare plan (`faza-12-cloudflare.md`) čekaju Vladana.
- **SAJT JE LANSIRAN 1. 12. 2026.** na https://vladandjurovic.me (detalji u [faza-12-lansiranje.md](faza-12-lansiranje.md)). **`sh server/objavi.sh` sada mijenja pravi sajt**, jer proba pokazuje isti servis. Objava se radi samo uz Vladanovu izričitu potvrdu, a izmjene se prije toga provjeravaju lokalno. Prijava Agenciji (čl. 27) nije poslata prije lansiranja (Vladanova odluka). Slijedi: probni upit, chat i mejl, Google Search Console, PageSpeed, pa Cloudflare.
- **Chat, upiti i čuvanje podataka (objavljeno 1. 12. 2026):** važeća pravila su u odjeljku [Chat, upiti i podaci](#chat-upiti-i-podaci-važeća-pravila) niže. Ona imaju prednost nad starijim zapisima o chatu i rokovima u ovom fajlu, planu, dizajnu i `faza-8-chat.md`.
- **Logo: samo ime i prezime, bez znaka, font Mona Sans** (28. 11. 2026). Treće skice, sa imenom u dva reda i kombinacijama boja, su u [logo-skice-3.html](logo-skice-3.html). Vladanu se sviđaju F4 (prezime u limeti) i F6 (prezime kao obrub). Dorade su u [logo-skice-4.html](logo-skice-4.html): G0 je F4 malim slovima, G1/G2 su F4 velikim slovima (limeta traka ide ispod imena i ne prelazi preko njega), H1–H3 su F6 sa limeta rubom. **Konačni logo je G0** (F4 malim slovima): „Vladan / Đurović“, Mona Sans 850 / 110 %, a prezime je na limeta traci (svijetlo) ili u limeta slovima (tamno). Traka ima jednak razmak gore i dolje, a računa se prema stvarnoj visini slova (skripta `bars()` u logo-skice-4.html). Finalni fajlovi su u `logo/` (pregled: `logo/pregled.html`), a generator u `logo/izvor/make_logo.py` (fontTools; pozicije slova se mjere u Chromeu sa istim font fajlom, `measure.html`). Font za sajt je `fonts/MonaSans[wdth,wght].ttf`.
- **Potpis (29. 11. 2026):** pravi ga Claude, a ne Vladan rukom. Stil je P2, font Birthstone Bounce (OFL, `fonts/BirthstoneBounce-Medium.ttf`), nagnut −4° i sa crtom ispod. Fajlovi su u `potpis/` (`currentColor` verzija za sajt), a generator je `potpis/izvor/make_potpis.py` (fontTools; pozicije slova se mjere u Chromeu, `potpis/izvor/measure.html`). Fotografija za radom ostaje privremena slika `dizajn/assets/kolaz-za-radom-privremeno.jpg` dok Vladan ne pošalje pravu.
- **Faza 3 (dizajn) je u toku:** žičani okviri su odobreni. Detaljan dizajn početne je u `dizajn/pocetna.html` (tokeni u `dizajn/dizajn-sistem.md`, materijali u `dizajn/assets/`) i čeka pregled. Fontovi: Mona Sans za naslove i tekst (lokalni fajl), a Instrument Serif i JetBrains Mono preko Google Fonts. Headless Chrome ne može ići ispod 500 px širine, pa se prikaz za telefon renderuje na 500 px.
- **Hero je cinematic** (izdvojen portret, riječi oko njega, kursor = sočivo „sistema“, kod u `pocetna.html` i funkcija `layout()`). **Sajt ima svijetlu i tamnu temu** (`data-theme`), a header nema status. U headless Chromeu se CSS animacije ne odvijaju, pa se za render prave privremene kopije sa ugašenim animacijama, a sočivo se postavlja preko `window.__hero(x,y,r)`. Kopije se poslije brišu. Za provjeru rendera koristi se headless Chrome, jer pregled u aplikaciji ne prikazuje velike HTML fajlove pouzdano.
- **Druga runda dizajna (28. 11. 2026):** u heroju je portret usklađen sa paletom, a sočivo prikazuje portret od koda (canvas; izvor je ugrađen kao data URI, jer Chrome ne da čitanje piksela slike otvorene sa diska). U sekciji Problem je pravi telefon sa aplikacijom za poruke. Usluge imaju izbor sajt / automatizacija / oboje (**Vladan radi i samo sajtove i samo automatizacije**), a kontakt je upitnik u 7 koraka. Gotovi elementi iz Aceternityja, React Bitsa i Shadersa se traže pri prenosu u `sajt/` (pretraga preko npx je bila blokirana bez dozvole).
- **Treća runda (28. 11. 2026):** dodata je usluga „Izvještaji i predlozi“ (analitika sajta i Instagrama, izvještaj sa tri predloga, agent ne piše objave). Opisana je bez primjera izvještaja dok se ne uradi za prvog klijenta. Portret u heroju je potamnjen (`dizajn/assets/hero-portret.webp`), a dno heroja se utapa u stranicu (`.fog`). Sekcija Saradnja naglašava da je klijent uključen cijelo vrijeme („vaš brend, vi odlučujete, ja predlažem i izvodim“), a live chat je usluga u panelu 03 i živi primjer na sajtu.
- **Početna je odobrena 28. 11. 2026.** Studija slučaja Stara Varoš je u `dizajn/studija-stara-varos.html` (dijeli stilove sa početnom; snimci i video sa živog sajta stara-varos-website.vercel.app su u `dizajn/assets/sv-*`) je **odobrena 28. 11. 2026.** Studija Luka Glavčić je u `dizajn/studija-luka-glavcic.html` i **odobrena je 28. 11. 2026.** Stranica /hermes je u `dizajn/hermes.html`; 29. 11. 2026 je dobila snimke novog dashboarda (dodatak `pai-os`, probni podaci) i tekst usklađen sa novim Hermesom (Hermes Agent na Hostinger VPS-u, 9 agenata) i **odobrena je 29. 11. 2026**. Male stranice /hvala, 404 i /privatnost su u `dizajn/hvala.html`, `dizajn/404.html` i `dizajn/privatnost.html` i **odobrene su 29. 11. 2026**. Meni i chat u svim stanjima su u `dizajn/meni-i-chat.html` (radi i uživo, sa demo tokom razgovora) i **odobreni su 29. 11. 2026**. Plan animacija (tokeni, pravila, sekcija po sekcija) je u `dizajn/plan-animacija.md`, probne animacije u `dizajn/animacije.html`; **odobren 29. 11. 2026** (podaci iz Hermes repoa `C:\Users\Vladan\Desktop\agenti_za_produktivnost`; aplikaciju ne pokretati bez Vladana, jer `.env` vodi na pravu bazu i Telegram bota). Pravi se po redizajnu (https://preview.luka-glavcic.pages.dev/, još nije gotov), a snimci su u `dizajn/assets/lk-*`. Sekcija „Rezultati“ sa Lukinog sajta se ne prikazuje, jer su tamo još primjeri. Snimci tuđih stranica i animacija se prave preko CDP-a iz Node-a (`--remote-debugging-port`, bez instaliranja paketa), sličica po sličica, pa ffmpeg.
- **Faza 2 (tekstovi) je odobrena 28. 11. 2026:** nacrt 1 je u `tekstovi/`, a otvorena mjesta su označena sa ❓. Pravilo: bez izmišljenih rezultata, izjava i tvrdnji o saradnji. Stara Varoš, Generator faktura i Mojito se predstavljaju neutralno: bez oznaka, ali i bez tvrdnje da su rađeni za klijenta. Vladan je fizičko lice (nije preduzetnik), a podaci se čuvaju na EU serverima (važeći rokovi su u odjeljku „Chat, upiti i podaci“).
- **Pažnja:** pregled u aplikaciji nema internet, pa Google fontove ponekad prikazuje zamjenskim fontom iako `document.fonts.check` vraća true. Za tačna mjerenja i prikaz fontova koristi se headless Chrome sa lokalnim font fajlom. Nije odlučeno da li i naslovi sajta prelaze sa Inter Tight na Mona Sans.
- Pregled fontova u aplikaciji nema internet, pa Google fontovi tamo možda neće biti učitani. Za konačnu provjeru fontova koristi se Vladanov Chrome.
- Generisane (AI) radne slike su u `C:\Users\Vladan\Desktop\slike za sajt - radne`. Predlog je da budu samo privremene i da se prije lansiranja zamijene stvarnim fotografijama (odluka čeka Vladana).
- Ključno iz plana: domen `vladandjurovic.me`, Hostinger VPS, javni repo, bez cijena na sajtu, poslodavci se ne pominju, live chat sa Hermesom (važeća pravila su u odjeljku „Chat, upiti i podaci“), hero portret `DSC_0063` iz `C:\Users\Vladan\Desktop\slike`, a nove fotografije stižu u `C:\Users\Vladan\Desktop\slike za sajt`.
- Otvorena pitanja: sekcija 10 u briefu.

## Kako se projekat pokreće

Kod sajta je u `sajt/` (Next.js 16 + React 19, TypeScript, Tailwind 4, shadcn). Ostatak repozitorija je dokumentacija i HTML skice. Prije pisanja koda pročitati `sajt/AGENTS.md`, jer ova verzija Next.js-a ima izmjene u odnosu na starije.

- Instalacija: `npm install --prefix sajt`
- Razvoj: `npm --prefix sajt run dev` (http://localhost:3000, ili preview „sajt“ iz `.claude/launch.json`)
- Build: `npm --prefix sajt run build`
- Server (Docker + Caddy na Hostinger paketu APP 2, isti server kao Hermes, 89.116.139.39): `server/` i uputstvo `server/README.md`. Jedan zajednički Caddy za Hermes i sajt (radi od 29. 11. 2026). Probna objava: https://proba.vladandjurovic.me. Nova verzija: `sh server/objavi.sh` (repo je privatan, kod se šalje sa računara). Sajt ide u produkciju kao `output: "standalone"`, a `/lab` tamo vraća 404.
- `/lab` je probna stranica za isprobavanje komponenti i ne ide na pravi sajt (sada `app/[locale]/lab`).
- Struktura (faza 4, 29. 11. 2026): sve stranice su pod `app/[locale]/` (next-intl: `cnr` bez prefiksa, `en` na `/en`, `proxy.ts`, `i18n/`, `messages/`). Tokeni i stilovi komponenti su u `app/globals.css` (klase iz dizajna: `.wrap`, `.lbl`, `.btn`, `.hdr`, `.mn`…), fontovi u `app/fonts.ts`, GSAP krivulje u `lib/gsap.ts`, a header, meni i footer u `components/site/`. Svaka stranica i layout pod `[locale]` mora pozvati `setRequestLocale(locale)` (zbog `cacheComponents`).

### Biblioteke za komponente i ideje (Vladanova odluka, 28. 11. 2026)
Za rad i ideje na sajtu koristimo ove tri biblioteke. Kad se pravi neka sekcija, prvo se ovdje traži gotov element, pa se prilagođava paleti A i Mona Sans fontu.
- **Aceternity UI**: `npx shadcn@latest add @aceternity/<ime>` (iz `sajt/`). Pretraga: `npx shadcn@latest search @aceternity -q "<pojam>"`.
- **React Bits**: `npx shadcn@latest add @react-bits/<Ime>-TS-TW` (uvijek TypeScript + Tailwind varijanta). Pretraga: `npx shadcn@latest search @react-bits -q "<pojam>"`.
- **Shaders (shaders.com)**: npm paket `shaders`, uvozi se iz `shaders/react`. Uputstvo je u skillu `sajt/.claude/skills/shaders`. Pretraga gotovih efekata: `npx shaders search "<izgled>"`. Instalacija gotovih preseta traži Pro nalog.
- MCP serveri (`shadcn`, `shaders`) su u `.mcp.json`. Shaders MCP traži prijavu na Shaders nalog, a nju radi Vladan.
- Pregled u aplikaciji pauzira animacije i WebGPU kad je sakriven, pa se animacije provjeravaju u pravom Chromeu (puppeteer-core sa sistemskim Chromeom).

## Chat, upiti i podaci (važeća pravila)

Odluke od 1. 12. 2026. Objavljeno na pravom sajtu (`d65561d`).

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
- **Telegram, klijenti:** ispod upita dugme „✅ Sarađujemo“, zatim „🏁 Saradnja završena“; `/klijenti`, `/upiti` (zadnjih 10). Bot svakih 6 mjeseci pita da li saradnja traje; bez odgovora ništa se ne briše i pita opet za 30 dana. Upiti nemaju drugi ekran za uređivanje.
- **Pregled svih chatova:** Hermes dashboard (https://upbeat-fern-964029.hostingersite.com, Vladan se sam prijavljuje), kartica „Chat“.

### Server i provjere
- Redovni poslovi: `server/odrzavanje.sh` → `/api/odrzavanje?posao=chat|klijenti|mjesecni`; u crontabu servera (chat na 10 min, klijenti dnevno, mjesečni 1. u mjesecu), log `/var/log/vladan-odrzavanje.log`.
- Telegram webhook mora primati i `callback_query` (`server/telegram-webhook.sh`), inače dugmad ne rade.
- Izmjena `SOUL.md`: `sh server/hermes-webchat/postavi.sh` **odmah mijenja pravi chat**, pa tek uz Vladanovu potvrdu; zatim `test_agent.py` (na serveru, komanda je u zaglavlju fajla). Ako padne, vratiti prethodni `SOUL.md`.
- Novi server ili ista izmjena od nule: redoslijed je u `server/README.md` (SQL prije koda).
- Lokalna proba chata radi se bez pravih servisa (lažni Supabase, Telegram i Hermes), jer je baza prava i sajt lansiran. Pomoćne skripte za to bile su privremene i **nijesu u repou**; lažna baza mora provjeravati i uslov katanca `ai_zakljucan_do`, inače daje dupli Hermesov odgovor.
- Testni podaci na pravoj bazi brišu se samo uz Vladanovu potvrdu tačnog spiska. 1. 12. 2026. obrisano je svih 11 testnih chatova; 4 upita su ostala.
- Još nije potvrđeno uživo: prave Telegram komande i dugmad (Vladan treba da proba), samostalno pokretanje poslova po rasporedu i probni upit kroz upitnik poslije ove objave.

### Evidencija kontakata (Google tabela, 1. 12. 2026)
**Napravljeno lokalno, nije objavljeno ni uključeno** (čeka Vladanove korake iz [server/klijenti-tabela/README.md](server/klijenti-tabela/README.md); kad se uključi, ovaj red i status gore treba promijeniti).
- Upit i Cal.com poziv (`/api/cal`, potpisan webhook) upisuju se u tabelu, jedan red po mejlu (`server/klijenti-tabela/Kod.gs`, `sajt/lib/contacts/sheet.ts`). Sajt ne dira Vladanove kolone. Novi red samo uz saglasnost; raniji upiti se ne prenose.
- Rok **5 godina od posljednjeg kontakta važi samo za tabelu**, briše se ručno. Ostali rokovi se ne mijenjaju.
- **Jedna obavezna kvačica** (upitnik i Cal.com forma, identifikator `saglasnost`) obuhvata čuvanje, odgovor i kasnije javljanje. To je Vladanov izbor, iako je upozoren da takva saglasnost za kasnije ponude vjerovatno ne važi; pitanje je u `pravno/pitanja-za-pravnika.md`. U chatu nema obavještenja, jer se tamo mejl ne prikuplja.
- Privatnost sa ovim tekstom ne objavljivati prije nego što su tabela i Cal.com kvačica spremne.

## Pravila

- **Hostinger MCP** (`hostinger` u `.mcp.json`, prijava OAuth-om koju radi Vladan): prije svake izmjene DNS-a, mejla ili firewalla i prije brisanja pokazati tačnu izmjenu i sačekati potvrdu. Ništa se ne kupuje ni produžava bez izričitog „da“. DNS glavnog domena se ne usmjerava na server dok Caddy ne preuzme port 80.

- Sajt je dvojezičan: crnogorski (primarno) i engleski. Mejl na sajtu: `kontakt@vladandjurovic.me` na crnogorskoj verziji, `contact@vladandjurovic.me` na engleskoj (uključujući mejl potvrde na engleskom). Oba su aliasi za sanduče `vladan@`. Od 30. 11. 2026. mejl domena je na **Google Workspace** (MX `SMTP.GOOGLE.COM`), a ne na Hostinger mailu.
- Tajne (.env, ključevi, tokeni) se ne commituju; vidi `.gitignore`.
- Sajt se ne objavljuje bez Vladanove izričite potvrde.
