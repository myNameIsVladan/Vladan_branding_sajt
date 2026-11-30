# Faza 11 · Provjera kvaliteta

Urađeno i objavljeno na probnoj adresi 30. 11. 2026., u dva kruga. **Faza je zatvorena 1. 12. 2026.** Provjera na Safariju nije urađena i prelazi u [fazu 12](faza-12-lansiranje.md).

## PageSpeed Insights (Googleovi serveri, probna adresa)

Izmjereno 30. 11. 2026. preko pagespeed.web.dev (Lighthouse 13.6.0), na verziji koja je sada na probi. Gdje su dva broja, to su dva odvojena mjerenja; ostalo je mjereno jednom.

| Stranica (telefon) | Brzina | Glavni sadržaj (LCP) | Blokiranje |
|---|---|---|---|
| Početna | **88 i 88** | 3,7 s | 10–70 ms |
| Početna, engleski | **92** | 3,3 s | 30 ms |
| /radovi | **78 i 90** | 5,2 i 3,6 s | 20–30 ms |
| Studija Stara Varoš | **92** | 3,3 s | 30 ms |
| /hermes | **97** | 1,4 s | 50 ms |
| /privatnost | **99** | 1,1 s | 80 ms |

Početna na računaru: **100**. Pristupačnost i dobre prakse su 100. SEO je 69 samo zbog namjerne zabrane indeksiranja na probi.

Ove brzine su znatno bolje od mojih sa ovog računara (ispod), najviše zbog blokiranja: ovdje 10–80 ms, a kod mene često preko 1.000 ms. Vjerovatan razlog je da se kod mene sve crtalo bez grafičke kartice, a pri nekim mjerenjima je računar bio i zauzet.

## Brojevi (Lighthouse sa ovog računara, telefon, probna adresa)

Lighthouse 13.6.0 sa ovog računara, analitika blokirana. Svaki broj je srednja vrijednost od pet mjerenja.

### Uobičajeno mjerenje (Lighthouse procjenjuje sporu mrežu)

| Stranica | Brzina: prije faze → 1. krug → sada | Glavni sadržaj (LCP): prije → 1. krug → sada |
|---|---|---|
| Početna | 45 → 83 → **77** | 5,5 → 1,8 → **1,8 s** |
| Početna, engleski | 49 → 69 → **73** | 5,5 → 1,8 → **1,8 s** |
| /hermes | 89 → 98 → **98** | 1,8 → 1,8 → **1,8 s** |
| /radovi | 74 → 82 → **85** | 5,5 → 4,5 → **3,7 s** |
| Studija Stara Varoš | 68 → 77 → **84** | 6,1 → 4,6 → **3,9 s** |
| /privatnost | 95 → 96 → **97** | 1,8 → 1,8 → **1,8 s** |

**Cilj 90+ je i dalje dostignut samo na dvije od šest stranica.** Ocjene početne mnogo kolebaju: sada od 71 do 90 (engleska od 66 do 91), a poslije 1. kruga od 73 do 98. Zato se iz razlike 83 → 77 ne može zaključiti ni da je bolje ni da je gore. Kolebanje dolazi od „blokiranja“, jer Lighthouse ovdje sve crta bez grafičke kartice.

Pristupačnost (100) i SEO (69, jedini nalaz je namjerna zabrana pretraživača na probi) mjereni su u 1. krugu i u 2. krugu nijesu ponavljani.

### Sa stvarno usporenom mrežom i procesorom

Ovdje se mreža i procesor zaista uspore, pa su vremena bliža onome što bi vidio posjetilac. Poređenje je 1. krug → sada, na istom serveru, istog dana.

| Stranica | Prvi prikaz | Glavni sadržaj (LCP) | Brzina |
|---|---|---|---|
| Početna | 2,1 → 2,9 s | vidi „Portret“ ispod | 37 → 54 |
| Početna, engleski | 2,1 → 2,2 s | vidi „Portret“ ispod | 49 → 60 |
| /hermes | 3,0 → 2,8 s | 3,1 → **2,8 s** | 64 → 68 |
| /radovi | 2,1 → 2,3 s | 3,1 → **3,0 s** | 68 → 70 |
| Studija Stara Varoš | 2,4 → 2,5 s | 4,0 → **3,7 s** | 51 → 54 |
| /privatnost | 2,0 → 2,5 s | 2,8 → **2,5 s** | 68 → 73 |

- **Prvi prikaz** je na nekim stranicama ispao kasnije. Na crnogorskoj početnoj pojedinačna mjerenja se preklapaju (ranije 2,0–3,3 s, sada 2,1–3,0 s).
- **Kolona „brzina“** ovdje jako zavisi od „blokiranja“, koje koleba i na stranicama na kojima se skripte nijesu mijenjale. Ne treba je pripisati samo izmjenama. Isto važi i za male razlike u ostalim kolonama.

### Portret na početnoj

Na početnoj se brojka „glavni sadržaj“ ne može porediti. Pregledač je ranije uvijek mjerio portret, a sada u 7 od 10 mjerenja bilježi riječ iz naslova. Zato su mjerene dvije druge stvari.

- **Preuzimanje (proba, pet mjerenja):** portret stiže za **2,1–2,2 s** umjesto za 4,6–4,7 s.
- **Kad se zaista vidi na ekranu:** snimanje ekrana uz isto usporavanje, lokalni build, svijetla tema, pet mjerenja. Dvije verzije se razlikuju **samo po ranom učitavanju**.

| | Bez ranog učitavanja | Sa ranim učitavanjem |
|---|---|---|
| Početna: naslov / portret | 3,5 / 4,9 s | 3,3 / **3,4 s** |
| Engleski: naslov / portret | 3,5 / 4,5 s | 3,8 / **3,9 s** |

Portret sada izlazi gotovo zajedno s naslovom. Razlike u naslovu su u granicama kolebanja. Na probi se sada portret vidi za oko 3,5 s (engleski 3,7 s).

**S grafikom i četiri puta sporijim procesorom** obje početne na probi blokiraju oko 100–110 ms u prve četiri sekunde (u pojedinačnim mjerenjima 73–151 ms). U 1. krugu je bilo 70–95 ms, a prije faze, na lokalnom buildu, oko 500–800 ms.

**Na pravom telefonu nije mjereno.**

## Šta je urađeno

### 1. krug

**Brzina**
- Animacije se pripremaju tek kad sekcija priđe ekranu, a ne sve pri učitavanju.
- Hero na telefonu: naslov više ne čeka skripte; portret od koda se crta u sitnim dijelovima.
- Slike su u WebP-u, radovi imaju užu verziju za telefon, a video Stare Varoši je upola manji (2 MB → 1 MB).
- Unaprijed se učitava manje fontova; drugi video na studiji ne učitava se odmah.

**Nepostojeće adrese** sada vraćaju pravi status 404 na oba jezika. Spisak stranica je u `sajt/lib/routes.ts`.

**Pristupačnost:** sivi tekst je za nijansu tamniji; stara poruka u maketi telefona je čitljivija; dodat je link „Preskoči na sadržaj“; popravljen je naziv dugmeta za chat i prekidača jezika. Tastaturom se više ne gubi fokus na uslugama, a rad ili pitanje u fokusu uvijek se vidi.

**Pretraga i dijeljenje:** kanonske adrese i veze među jezicima (uklonjena je neispravna oznaka `cnr` iz zaglavlja servera), slike za dijeljenje za pet stranica na oba jezika, `sitemap.xml`, `robots.txt` i strukturisani podaci (autor, sajt, česta pitanja, putanja do studije). Slike: `sajt/public/og/`, generator `og/izvor/make_og.mjs`. Primjer: https://proba.vladandjurovic.me/og/pocetna-cnr.jpg

**Sitnice:** naslov kartice na 404; uklonjeno pet neiskorišćenih slika iz početnog Next.js projekta; lint je bez grešaka (`BlurText.tsx`, gotova komponenta za probnu stranicu `/lab`, izuzet je iz provjere).

### 2. krug

- **Font:** fajl Mona Sans je smanjen sa 341 na 74 KB (preko mreže je ranije išlo oko 210 KB). Ostale su samo težine i širine koje sajt koristi i latinica. Pošto je „Mona“ rezervisano ime, smanjeni font se interno zove „VD Sans“; autorska prava i licenca ostaju. Pravi ga `fonts/izvor/make_web_font.py`.
- **Portret na početnoj** pregledač sada traži odmah, a ne tek kad učita CSS, i to samo varijantu koja će se vidjeti. Verzija za telefon je smanjena sa 63 na 42 KB.
- **Slike studija:** snimci telefona i detalji imaju manje verzije, a početne slike videa su jače sabijene. Studija Stara Varoš je lokalno lakša za oko 180 KB.
- **Portret od koda:** izvorna slika 40 → 19 KB, piksel u piksel ista.
- **Tekstovi:** pregledaču idu samo oni koje sam ispisuje, pa je HTML svake stranice 1,5–3,3 KB manji (sabijeno).
- **Ponovne posjete:** slike i logo se čuvaju sedam dana. U tamnoj temi se svijetli logo više ne preuzima unaprijed.

### Isprobano i vraćeno

- **CSS ubačen u samu stranicu:** prvi prikaz 0,2–0,3 s sporiji, a HTML 2,5 do 3 puta veći.
- **Portret s niskim prioritetom:** stizao je tek za oko 4,9 s, dakle nije bolje nego bez ranog učitavanja.

### Nije urađeno

- **Kasnije učitavanje biblioteke za animacije (GSAP):** na Radovima i studiji bi, po gornjoj procjeni, donijelo najviše oko 0,4 s i 2–3 boda. Izmjereno je tako što je biblioteka potpuno isključena, pa je stvarni dobitak vjerovatno manji. Traži prepravku koda animacija koje si već odobrio, pa to nijesam radio.

## Šta se promijenilo u ponašanju

- **Sočivo na telefonu** kreće čim se uvod u heroju odigra: najkasnije 0,9 s pošto JavaScript pripremi hero, a na sporoj vezi oko 0,3 s. U 1. krugu sam ga bio odložio na 2,4 s radi bolje ocjene, pa je na telefonu primjetno kasnilo; poslije tvoje primjedbe je vraćeno.
- **Vrh stranica** (studije, Hermes, Radovi, privatnost, 404): uvod više ne dijeli naslov na redove, nego cijeli naslov izlazi iz maske. Time je popravljena i moja greška iz faze 10: sadržaj se prvo pojavio, pa nestao i ponovo ušao.
- Ono što je već na ekranu kad skokom dođeš na sekciju ne animira se.
- **Zamijenjena slika** sa istim imenom može se kod ranijih posjetilaca viđati stara do sedam dana (poslije toga još jednom, dok se u pozadini ne preuzme nova). Slika koja treba da se vidi odmah dobija novo ime.
- **Na računaru**, ko ručno izabere temu drugačiju od teme sistema, preuzme i jedan portret viška (70 ili 97 KB).

## Tvoj pregled

- [ ] **Pravi telefon:** da li se početna otvara brzo i da li skrol ide glatko. Pogledaj hero, **oštrinu portreta**, sočivo i radove.
- [ ] **Safari** (iPhone ili Mac): na ovom računaru ga nema, pa nije provjeren. Prođi početnu, upitnik, chat, meni i jednu studiju.
- [ ] **Slike za dijeljenje:** otvori primjer iznad. Prikaz linka u porukama radiće tek na glavnom domenu, jer slike pokazuju na njega.

## Tvoja odluka

**Footer** na oba jezika kaže da je kod javan na GitHubu, a repo je privatan. Prije lansiranja ili otvaramo repo (tada prvo pregledati šta se u njemu vidi) ili mijenjamo rečenicu.

## Šta je provjereno, a šta nije

**Provjereno u 2. krugu:**
- Font: širine probnog teksta u 66 kombinacija težine i širine razlikuju se najviše 0,05 % od starog fonta.
- Poređenje snimaka stare i nove verzije (četiri stranice, telefon i računar, smanjeni pokreti): iste visine stranica, različito najviše 0,31 % piksela.
- Osam adresa na oba jezika, uz otvoren meni, chat, upitnik do posljednjeg koraka (bez slanja) i prelaz sa zavjesom: svi tekstovi se ispisuju, bez grešaka u konzoli (Chrome, lokalni build).
- Provjere animacija iz faze 10 (Chrome, lokalni build).
- Portret: u obje teme, na telefonu i računaru, preuzima se samo jedna varijanta (Chrome, lokalni build).
- Firefox 161 na probi: osam stranica na dvije širine, bez grešaka u konzoli, slomljenih slika i vodoravnog skrola.
- Statusi 200 i 404 na probi, zapisi servera bez grešaka. Provjera metapodataka i mape sajta na lokalnom buildu: bez problema.

**Provjereno u 1. krugu, nije ponavljano:** axe (devet stranica, obje teme, računar i telefon, otvoreni meni, chat, česta pitanja i upitnik) bez nalaza; tastatura (Tab) kroz početnu, Hermes, Radove i studiju.

**Nije provjereno:** pravi telefon, Safari, čitač ekrana, upitnik poslat do kraja poslije ovih izmjena, prikaz linka u aplikacijama za poruke, Search Console i alati za provjeru strukturisanih podataka.

## Za lansiranje (faza 12)

- Izbaciti `proba.vladandjurovic.me` iz `ANALYTICS.domains` (`sajt/lib/site.ts`).
- Ostale stavke za domen su u [faza-8-chat.md](faza-8-chat.md) („Prije javnog lansiranja“).
- Poslije lansiranja prijaviti `https://vladandjurovic.me/sitemap.xml` u Google Search Console i ponovo izmjeriti brzinu.
