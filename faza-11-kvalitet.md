# Faza 11 · Provjera kvaliteta

Urađeno i objavljeno na probnoj adresi 30. 11. 2026. **Faza se zatvara tvojim pregledom.**

## Brojevi (Lighthouse, telefon, probna adresa)

Lighthouse 13.6.0 sa ovog računara, analitika blokirana. „Sada“ je srednja vrijednost od pet mjerenja.

| Stranica | Brzina prije → sada | Glavni sadržaj (LCP) prije → sada |
|---|---|---|
| Početna | 45 → **83** | 5,5 s → 1,8 s |
| Početna, engleski | 49 → **69** | 5,5 s → 1,8 s |
| /hermes | 89 → **98** | 1,8 s → 1,8 s |
| /radovi | 74 → **82** | 5,5 s → 4,5 s |
| Studija Stara Varoš | 68 → **77** | 6,1 s → 4,6 s |
| /privatnost | 95 → **96** | 1,8 s → 1,8 s |

**Cilj 90+ je dostignut samo na dvije od šest mjerenih stranica.** Pristupačnost je 100 na svih šest (prije 96 na početnoj). SEO je 69, a jedini nalaz je namjerna zabrana pretraživača na probi.

- **Brzina na početnoj se mnogo mijenja od mjerenja do mjerenja:** u pojedinačnim mjerenjima na probi poslije izmjena bila je od 73 do 98.
- **Engleska početna:** Lighthouse nema grafičku karticu, pa sve crta procesorom i tu čeka. U drugoj provjeri, s grafikom i četiri puta sporijim procesorom, obje početne blokiraju 70–95 ms u prve četiri sekunde (jedno prvo, „hladno“ mjerenje: 1,7 s). Prije izmjena je ta provjera, na lokalnom buildu, davala oko 500–800 ms. **Na pravom telefonu nije mjereno.**
- **Radovi i studija:** koči ih količina podataka na sporoj mreži. Najveći pojedinačni fajl je font Mona Sans (oko 210 KB). Smanjio bi se izdvajanjem samo potrebnih slova, a za to treba preuzeti alat (vidi „Tvoje odluke“). Koliko bi ocjena porasla nije izmjereno.

## Šta je urađeno

**Brzina**
- Animacije se pripremaju tek kad sekcija priđe ekranu, a ne sve pri učitavanju.
- Hero na telefonu: naslov više ne čeka skripte; portret od koda se crta u sitnim dijelovima.
- Slike su u WebP-u, radovi imaju užu verziju za telefon, a video Stare Varoši je upola manji (2 MB → 1 MB).
- Unaprijed se učitava manje fontova; drugi video na studiji ne učitava se odmah.

**Nepostojeće adrese** sada vraćaju pravi status 404 na oba jezika. Spisak stranica je u `sajt/lib/routes.ts`.

**Pristupačnost:** sivi tekst je za nijansu tamniji; stara poruka u maketi telefona je čitljivija; dodat je link „Preskoči na sadržaj“; popravljen je naziv dugmeta za chat i prekidača jezika. Tastaturom se više ne gubi fokus na uslugama, a rad ili pitanje u fokusu uvijek se vidi.

**Pretraga i dijeljenje:** kanonske adrese i veze među jezicima (uklonjena je neispravna oznaka `cnr` iz zaglavlja servera), slike za dijeljenje za pet stranica na oba jezika, `sitemap.xml`, `robots.txt` i strukturisani podaci (autor, sajt, česta pitanja, putanja do studije). Slike: `sajt/public/og/`, generator `og/izvor/make_og.mjs`. Primjer: https://proba.vladandjurovic.me/og/pocetna-cnr.jpg

**Sitnice:** naslov kartice na 404; uklonjeno pet neiskorišćenih slika iz početnog Next.js projekta; lint je bez grešaka (`BlurText.tsx`, gotova komponenta za probnu stranicu `/lab`, izuzet je iz provjere).

## Šta se promijenilo u ponašanju

- **Sočivo na telefonu** kreće oko 2,4 s poslije učitavanja (ranije 0,9 s).
- **Vrh stranica** (studije, Hermes, Radovi, privatnost, 404): uvod više ne dijeli naslov na redove, nego cijeli naslov izlazi iz maske. Time je popravljena i moja greška iz faze 10: sadržaj se prvo pojavio, pa nestao i ponovo ušao.
- Ono što je već na ekranu kad skokom dođeš na sekciju ne animira se.

## Tvoj pregled

- [ ] **Pravi telefon:** da li se početna otvara brzo i da li skrol ide glatko. Pogledaj hero, sočivo i radove.
- [ ] **Safari** (iPhone ili Mac): na ovom računaru ga nema, pa nije provjeren. Prođi početnu, upitnik, chat, meni i jednu studiju.
- [ ] **Slike za dijeljenje:** otvori primjer iznad. Prikaz linka u porukama radiće tek na glavnom domenu, jer slike pokazuju na njega.

## Tvoje odluke

1. **Manji font:** da preuzmem Python pakete `fonttools` i `brotli` sa pypi.org (oko 3 MB, u privremeno okruženje) i izdvojim iz fonta samo potrebna slova?
2. **Footer** na oba jezika kaže da je kod javan na GitHubu, a repo je privatan. Prije lansiranja ili otvaramo repo (tada prvo pregledati šta se u njemu vidi) ili mijenjamo rečenicu.

## Šta je provjereno, a šta nije

**Provjereno 30. 11.:**
- Chrome bez prozora: provjere iz faze 10 (kačenje, linije, zavjesa, „nazad“, sidro) i prolaz kroz stranice na širini računara, telefona i uz smanjene pokrete, bez skrivenog sadržaja i vodoravnog skrola.
- Firefox 161 bez prozora: osam stranica na širini računara i na uskoj širini, bez grešaka u konzoli, slomljenih slika i vodoravnog skrola; kačenje, radovi i zavjesa na računaru.
- axe (automatska provjera pristupačnosti): devet stranica, obje teme, računar i telefon, i otvoreni meni, chat, česta pitanja i upitnik do posljednjeg koraka: bez nalaza.
- Tastatura (Tab) kroz početnu na dvije širine i kroz Hermes, Radove i studiju.
- Metapodaci i 12 adresa iz mape sajta, 10 slika za dijeljenje, statusi 200 i 404.
- Navala zahtjeva za `/privatnost` iz faze 8 nije se ponovila u Firefoxu (po dva zahtjeva po stranici).

**Nije provjereno:** pravi telefon, Safari, čitač ekrana, upitnik poslat do kraja poslije ovih izmjena, prikaz linka u aplikacijama za poruke, Search Console i alati za provjeru strukturisanih podataka.

## Za lansiranje (faza 12)

- Izbaciti `proba.vladandjurovic.me` iz `ANALYTICS.domains` (`sajt/lib/site.ts`).
- Ostale stavke za domen su u [faza-8-chat.md](faza-8-chat.md) („Prije javnog lansiranja“).
- Poslije lansiranja prijaviti `https://vladandjurovic.me/sitemap.xml` u Google Search Console i ponovo izmjeriti brzinu.
