# Plan animacija

**Faza 3 · 29. 11. 2026.** Kako se svaki dio sajta pomjera, kojim krivuljama i koliko dugo. Ovo je specifikacija za fazu 10 (animacije u kodu: GSAP + ScrollTrigger + Lenis). Probne animacije koje se mogu osjetiti uživo su u [animacije.html](animacije.html).

Osnova je dogovor iz `plan-sajta.md` (sekcija 4a): **umjereno, sa tri velika momenta** (hero, usluge, radovi), sve ostalo su tihi ulasci. Bez preloadera, bez teškog 3D-a, bez zvuka.

---

## 1. Pravila

1. **Svaka animacija ima razlog.** Pokazuje odakle je nešto došlo, objašnjava kako sistem radi ili potvrđuje klik. Ako razlog ne postoji, element se ne pomjera.
2. **Što se češće koristi, to se manje pomjera.** Hover i klikovi su kratki i tihi. Veliki pokreti su samo za ono što se vidi jednom (uvod, prelaz između stranica, radovi).
3. **Tastatura ne čeka animaciju.** Esc odmah zatvara meni i chat, Tab i Enter rade bez kašnjenja.
4. **Animiraju se samo `transform`, `opacity` i `clip-path`.** Ne animiraju se širina, visina, margine ni boja pozadine cijele stranice. Izuzetak je harmonika u čestim pitanjima (visina, jer nema zamjene).
5. **Ništa ne izlazi iz ništa.** Ulazak počinje od `scale(0.95–0.97)` i `opacity: 0`, nikad od `scale(0)`.
6. **Ulasci i izlasci koriste `ease-out`.** `ease-in` se ne koristi nigdje, jer usporava baš trenutak koji posjetilac gleda.
7. **Grupe ulaze redom**, sa 40–80 ms razmaka, a ne sve odjednom.
8. **„Smanji pokrete“** (`prefers-reduced-motion`): nema pomjeranja, kačenja, glatkog skrola ni zavjese. Ostaje samo kratko pojavljivanje (opacity, 150 ms) tamo gdje pomaže da se razumije promjena.
9. **Hover efekti samo na mišu** (`@media (hover: hover) and (pointer: fine)`). Na telefonu se dodir ne pretvara u lažni hover.
10. **Telefon:** nema kačenja sekcija, nema praćenja kursora, a skrol je prirodan (bez Lenisa za dodir).

---

## 2. Tokeni

Isti nazivi u CSS-u (`--ease-out`) i u GSAP-u (`CustomEase.create("out", "0.23, 1, 0.32, 1")`). U `dizajn/` HTML skicama još stoji stara krivulja `cubic-bezier(.22,1,.36,1)`, koja je skoro ista; u kodu se koristi samo ova lista.

### Krivulje
| Token | Vrijednost | Za šta |
|---|---|---|
| `--ease-out` | `cubic-bezier(0.23, 1, 0.32, 1)` | ulasci, otvaranja, sve što se pojavljuje (zadano) |
| `--ease-in-out` | `cubic-bezier(0.77, 0, 0.175, 1)` | pokret preko ekrana: zavjesa, panel menija |
| `--ease-drawer` | `cubic-bezier(0.32, 0.72, 0, 1)` | chat preko cijelog ekrana na telefonu |
| `ease` | ugrađena | hover i promjena boje |
| `linear` / `none` | — | sve što prati skrol (scrub), trake napretka, stalni pokret |

### Trajanja
| Token | Vrijednost | Za šta |
|---|---|---|
| `--d-press` | 120 ms | pritisak dugmeta (`scale(0.97)`) |
| `--d-hover` | 180 ms | hover: boja dugmeta, obrub, strelica |
| `--d-ui` | 240 ms | chat prozor, pregled u meniju, korak upitnika, harmonika |
| `--d-panel` | 450 ms | zatvaranje menija, polovina zavjese |
| `--d-open` | 600 ms | otvaranje menija |
| `--d-reveal` | 800 ms | ulazak naslova i blokova pri skrolu |
| `--d-intro` | 1100 ms | samo uvod heroja (riječi), portret 1600 ms |

### Razmak u grupi (stagger)
| Token | Vrijednost | Za šta |
|---|---|---|
| `--st-tight` | 40 ms | sitni elementi: oznake, čipovi, kartice agenata |
| `--st` | 60 ms | linkovi menija, redovi naslova, stavke liste |
| `--st-hero` | 120 ms | četiri riječi heroja |

### Skrol
- **Lenis:** `lerp: 0.1`, `wheelMultiplier: 1`, `syncTouch: false` (dodir ostaje prirodan). Linkovi na sekcije: `lenis.scrollTo(cilj, { duration: 1.2 })`, uz pomak za visinu headera.
- **Ulazak pri skrolu (zadano):** okida se kad vrh elementa pređe 85 % visine ekrana, samo jednom. `y: 24px → 0`, `opacity: 0 → 1`, `--d-reveal`, `--ease-out`.
- **Animacije koje prate skrol** (`scrub: true`) uvijek koriste `ease: "none"`, da skrol i pokret idu jedan uz drugi.

---

## 3. Zajedničko na svim stranicama

| Element | Okidač | Šta se dešava | Krivulja · trajanje | Telefon | Smanji pokrete |
|---|---|---|---|---|---|
| **Naslovi (H1, H2)** | ulazak u ekran | redovi izlaze odozdo iz maske (SplitText po redovima, `yPercent: 105 → 0`) | `--ease-out` · `--d-reveal` · `--st` | isto | odmah vidljivi |
| **Blokovi teksta i kartice** | ulazak u ekran | zadani ulazak (24 px + opacity) | `--ease-out` · `--d-reveal` · `--st` | isto | odmah vidljivi |
| **Dugme** | hover / pritisak | boja `ink → lime` (180 ms, ease); pritisak `scale(0.97)` | `--d-hover` / `--d-press` | samo pritisak | samo boja |
| **Link sa strelicom** | hover | strelica `x: 0 → 4px` | `--ease-out` · `--d-hover` | ne | ne |
| **Header** | skrol | sakrije se poslije 120 px skrola nadolje (`yPercent: -100`), vrati na skrol nagore; poslije 40 px postaje niži sa zamućenom pozadinom | `--ease-out` · 350 ms | isto | bez klizanja, samo se pojavi |
| **Meni (otvaranje)** | klik na „Meni“ | panel se spusti odozgo (`clip-path: inset(0 0 100% 0) → inset(0)`), linkovi izlaze iz maske sa kašnjenjem 0,18 s, desna kolona i dno ulaze poslije 0,45 s | panel `--ease-in-out` · `--d-open`; linkovi `--ease-out` · 700 ms · `--st` | isto | samo opacity 150 ms |
| **Meni (zatvaranje)** | klik na „Zatvori“ / Esc | panel se podigne; Esc zatvara odmah, bez animacije | `--ease-in-out` · `--d-panel` | isto | odmah |
| **Meni: hover na linku** | miš na linku | ostali linkovi na 32 % prozirnosti, tekst `x: 18px`, desno se mijenja pregled (opacity) | `--ease-out` · 350 ms; pregled 300 ms | ne | bez pomjeranja |
| **Chat (otvaranje)** | klik na dugme | prozor raste iz ugla dugmeta (`transform-origin: 100% 100%`, `scale: 0.96 → 1`, `y: 14px → 0`, opacity) | `--ease-out` · `--d-ui` | preko cijelog ekrana, odozdo (`yPercent: 100 → 0`), `--ease-drawer` · 450 ms | samo opacity 150 ms |
| **Chat (poruke)** | nova poruka | poruka uđe `y: 8px → 0` + opacity; „piše…“ tri tačke | `--ease-out` · 280 ms; tačke 1,1 s u petlji | isto | poruka se samo pojavi; tačke stoje |
| **Chat (traka 2 min)** | prva poruka | linija se puni limetom (`scaleX`), brojač ide unazad | `linear` · 120 s | isto | isto (to je informacija, ne ukras) |
| **Pregled odgovora uz dugme** | odgovor dok je chat zatvoren | uđe odozdo | `--ease-out` · 350 ms | isto | samo opacity |
| **Status tačka** | stalno | blago pulsiranje prstena | `ease-in-out` · 2 s u petlji | isto | bez pulsiranja |
| **Prelaz između stranica** | klik na link ka drugoj stranici | limeta zavjesa pređe odozdo nagore i pokrije ekran (`yPercent: 100 → 0`), na njoj naziv stranice u mono fontu (`RADOVI · STARA VAROŠ`), nova stranica se učita, zavjesa ode nagore | pokrivanje `--ease-in-out` · 350 ms; otkrivanje `--ease-in-out` · 400 ms; ukupno ispod 0,8 s | isto | nema zavjese, stranica se odmah promijeni |
| **Dugme „nazad“ u pregledaču** | istorija | bez zavjese, odmah (posjetilac ne smije da čeka kad se vraća) | — | — | — |
| **Tema (svijetla / tamna)** | klik | promjena je odmah; samo ikonica sunca / mjeseca se okrene 90° | `--ease-out` · `--d-ui` | isto | bez okretanja |

---

## 4. Početna, sekcija po sekcija

### S.00 · Hero (veliki momenat 1: uvod)
- **Uvod (jednom, pri učitavanju):** četiri riječi izlaze iz maske redom (`--d-intro`, `--st-hero`); portret izroni (`y: 46px`, `scale: 1.04 → 1`, zamućenje 14 px → 0) za 1600 ms; oznaka, tekst i dugmad se pojave poslije 1,1 s (`--d-reveal`). Ovo je i zamjena za preloader.
- **Sočivo „sistema“:** prati kursor sa kašnjenjem (lerp 0.15 po sličici), samo na mišu. Prsten „Od čega sam napravljen“ prati isto. Na telefonu sočivo ne postoji.
- **Stalni pokret:** isprekidane linije u pozadini klize (60 s, linear), zrno filma (1,2 s, u koracima). Oba staju kad hero izađe iz ekrana.
- **Skrol:** portret blago kasni za skrolom (`yPercent: 0 → 8`, scrub), magla na dnu ostaje.
- **Telefon i tablet (izmjena 29. 11. 2026, Vladanov zahtjev):** isti uvod, bez zamućenja portreta i bez paralaksa. Sočivo se kreće samo: uđe sa lijeve ivice ekrana i redom ide kroz 4 koraka toka (01 Upit → 04 Termin). Između koraka je fina tranzicija (easeInOut), a na svakom koraku kratko stane (~0,75 s). Poslije četvrtog koraka sporo i neprekidno luta po heroju kroz nasumične tačke (Catmull-Rom putanja) dok je hero u ekranu. Na dodir sočivo prati prst (skrol stranice radi normalno), a 2,5 s poslije podizanja prsta nastavi da luta od tog mjesta. Važi za sve uređaje bez miša i uske ekrane.
- **Smanji pokrete:** sve je odmah na mjestu, pozadina stoji, sočivo radi samo na klik i bez kašnjenja.

### S.01 · Problem (poruke koje stižu)
- **Desktop:** naslov lijevo stoji (CSS `sticky`, ne GSAP), telefon desno. Dok se skroluje kroz sekciju, poruke ulaze jedna po jedna na pragovima napretka (0,15 / 0,3 / 0,45 / 0,6): `y: 16px`, `scale: 0.97 → 1`, opacity, `--ease-out` · 320 ms. Na skrol nagore se vraćaju.
- **Brojač „bez odgovora“** se mijenja sa svakom porukom (broj klizne nagore, 180 ms).
- **Prebacivanje na sistem (prag 0,75):** na svaku poruku stigne automatski odgovor sa ✓, redom (`--st` 80 ms), a brojač pređe u „0 bez odgovora“.
- **Telefon:** bez praćenja skrola; cijeli niz se odigra jednom kad je telefon 40 % u ekranu (poruke svakih 0,5 s, pa odgovori).
- **Smanji pokrete:** odmah se vidi završno stanje (poruke sa odgovorima).

### S.02 · Kako razmišljam
- Riječi prelaze iz blijede u punu (`opacity: 0.22 → 1`, po riječima, scrub) dok paragraf prolazi od 80 % do 35 % visine ekrana. Ne mijenja se boja teksta, nego prozirnost (jeftinije).
- Na kraju „zaposleni koji ne spava“ dobija limeta marker riječ po riječ, sa lijeva na desno (200 ms po riječi, `--st` razmak). Na skrol nagore marker se gasi.
- **Telefon:** isto. **Smanji pokrete:** tekst pun, marker na mjestu.

### S.03 · Šta dobijate (veliki momenat 2: horizontalni skrol)
- **Desktop:** sekcija se zakači (GSAP `pin`), a šest panela se pomjera vodoravno dok se skroluje nadolje (`xPercent`, scrub, `ease: none`). Dužina zakačenog dijela: 100 % visine ekrana po panelu.
- **Zaustavljanje na panelu:** kad skrol stane, traka se sama poravna na najbliži panel (`snap`, 0,3–0,5 s, `--ease-out`), pa panel nikad ne ostane presječen.
- **Traka napretka** (1/6 … 6/6) prati skrol (`scaleX`, linear).
- **Izbor „sajt / automatizacija / oboje“:** paneli koji ne odgovaraju se utišaju (opacity 0.35, `--d-ui`), bez preslagivanja.
- **Telefon:** bez kačenja; paneli se prevlače prstom (CSS `scroll-snap`), tačkice ispod prate položaj.
- **Smanji pokrete:** kao na telefonu.

### S.04 · Kako to izgleda (ključni momenat, bez kačenja)
- Dok se normalno skroluje, linija toka se crta (scrub, `scaleX` na desktopu, `scaleY` na telefonu, od 70 % do 40 % visine ekrana).
- Kad linija stigne do čvora, čvor se upali u limeti (`scale: 0.9 → 1`, 240 ms) i iskoči mali prikaz interfejsa (mejl, Telegram, kalendar: `y: 12px`, opacity, `--ease-out` · 400 ms). Na skrol nagore se gase.
- Oznaka „Probajte i sami: pišite u chat“ se pojavi na kraju, a tačka pulsira.
- **Smanji pokrete:** linija nacrtana, svi čvorovi upaljeni.

### S.05 · Saradnja
- **Izmjena 1. 12. 2026:** animacija više nije jednokratna po satu, nego ide uz skrol kao S.04 (`collab-motion.tsx`): linija se puni (na telefonu uspravno), krug se upali i otkrije tekst koraka. Ranija verzija se pri bržem skrolu odigravala van ekrana i jedva se primjećivala.
- Linija između četiri koraka se iscrta jednom (`--ease-out` · 900 ms), koraci ulaze redom (`--st` 80 ms). Kartice „Vaš brend / Vaše odluke / Uvijek znate gdje smo“ zadanim ulaskom.

### S.06 · Radovi (veliki momenat 3: rad raste do punog ekrana)
- **Desktop:** za svaki rad sekcija se zakači. Rad počinje kao kartica u sredini (`clip-path: inset(18% 22% round 20px)`), a dok se skroluje otvara se do punog ekrana (`inset(0 round 0)`, scrub). Slika unutra se istovremeno smanjuje `scale: 1.15 → 1`, da izgleda kao da se kamera odmiče.
- Kad je rad preko cijelog ekrana: naziv, rečenica i dugme uđu (`y: 24px`, opacity, `--d-reveal`, `--st`).
- **Kursor „Pogledaj“:** mala limeta oznaka prati miš (lerp 0.2), pojavi se `scale: 0.9 → 1` za 180 ms kad miš uđe u rad. Samo na mišu.
- Video u radu se pušta samo dok je u ekranu.
- **Telefon (izmjena 30. 11. 2026, Vladanov zahtjev):** bez kačenja; kartica se otvara dok se skroluje (`inset(14% 13% round 22px) → inset(0 round 22px)`, slika `1.18 → 1`, od 92 % do 24 % visine ekrana), a tekst uđe kad je skoro otvorena. Tekst je preko slike.
- **Smanji pokrete:** radovi kao obične kartice, video na posteru.

### S.07 · Hermes
- Kartice agenata ulaze redom (`--st-tight`), Client je posljednji i dobija limeta obrub sa malim zakašnjenjem (200 ms) da se primijeti.
- Okvir dashboarda: zadani ulazak.

### S.08 · O meni
- Fotografije kolaža na desktopu blago kasne za skrolom, svaka drugom brzinom (`yPercent` od −4 do +6, scrub). Nagib fotografija je stalan, ne animira se.
- Video iz Karnaka: petlja samo dok je u ekranu, učitava se kad se sekcija približi.
- **Telefon:** kolaž se prevlači vodoravno, bez paralaksa.

### S.09 · Za koga radim
- Centralna rečenica izlazi red po red iz maske, kolone „Za vas je / Nije za vas“ ulaze redom (`--st`).

### S.10 · Česta pitanja
- Harmonika: odgovor se otvara (`grid-template-rows: 0fr → 1fr`, `--d-ui`, `--ease-out`), znak „+“ se okrene u „×“ (45°). Isto i sa tastaturom (otvaranje je rijetko, pa animacija ne smeta).

### S.11 · Kontakt (upitnik u 7 koraka)
- Prelaz između koraka: novi korak ulazi sa strane u smjeru kretanja (naprijed `x: 24px → 0`, nazad `x: −24px → 0`) uz opacity, `--d-ui`. Stari izlazi u suprotnu stranu za 160 ms.
- Traka napretka: `scaleX`, `--ease-out` · 300 ms.
- Izbor opcije: pritisak `scale(0.98)` (`--d-press`), kvačica se pojavi (opacity + `scale: 0.9 → 1`, 180 ms).
- Kad se pošalje: dugme pokaže „Šalje se…“, pa zavjesa vodi na /hvala.

---

## 5. Ostale stranice

| Stranica | Šta se pomjera |
|---|---|
| **Studije slučaja** | Hero: naslov iz maske, meta redom. Slike i snimci se otkrivaju pri ulasku (`clip-path: inset(0 0 100% 0) → inset(0)`, `--ease-out` · 800 ms). Videi samo dok su u ekranu. „Sljedeći rad“: na hover se slika blago uveća (`scale: 1.03`, 600 ms) i strelica pomjeri. |
| **/hermes** | Dijagram agenata: žice se crtaju jednom pri ulasku, agenti ulaze redom. Tok zadatka (Cilj → … → Izvještaj): koraci se pale redom dok se skroluje (scrub pragovi). „Moj dan“: vertikalna linija prati skrol. |
| **/hvala** | Tri stavke se štikliraju redom (0,5 / 1,1 / 1,7 s), a kartica „Iza kulisa“ prikazuje mejl, Telegram i bazu u istom ritmu. Smanji pokrete: sve odmah štiklirano. |
| **404** | Linija toka se iscrta (1,2 s), prekine se kod „Stranica ?“, pa se limeta luk iscrta nazad do početne (600 ms). Jednom. |
| **/privatnost** | Samo zadani ulasci; sadržaj lijevo označava sekciju bez animacije (čita se, ne gleda). |

---

## 6. Tehnička pravila za fazu 10

- **GSAP 3.13+** (svi dodaci su besplatni): `ScrollTrigger`, `SplitText`, `CustomEase`. U Reactu preko `useGSAP()`, koji sam čisti animacije kad se komponenta ukloni.
- **`gsap.matchMedia()`** dijeli tri slučaja: desktop (≥ 861 px, miš), telefon i „smanji pokrete“. Kačenja i praćenje kursora postoje samo u prvom.
- **Lenis + ScrollTrigger:** `lenis.on('scroll', ScrollTrigger.update)` i Lenis u `gsap.ticker`-u. Lenis se ne pokreće uz „smanji pokrete“.
- **`ScrollTrigger.refresh()`** poslije učitavanja fontova i slika, inače se pragovi pomjere.
- **`will-change`** samo dok animacija traje, ne stalno.
- **Stalni pokreti** (pozadina heroja, zrno, pulsiranje) staju kad element izađe iz ekrana (IntersectionObserver) i kad je kartica u pozadini.
- **Videi:** `preload="none"`, puštaju se preko IntersectionObservera, a poster je uvijek tu.
- **Provjera:** 60 sličica u sekundi na prosječnom Android telefonu (Chrome DevTools, usporen procesor 4×) i u pravom Chromeu preko puppeteer-core.

## 7. Šta se provjerava osjećajem (u pravom Chromeu, ne iz koda)

- Dužina zakačenog dijela kod usluga i radova (da ne bude predugo skrolovanje).
- Snap kod usluga: da li poravnanje djeluje prirodno ili „vuče“.
- Raspon u kom se ispisuje paragraf „Kako razmišljam“.
- Ritam zavjese između stranica (pokrivanje / otkrivanje).
- Kašnjenje sočiva u heroju (lerp).
- Svaku od ovih stvari pogledati i usporeno (2–5×, DevTools → Animations) i ponovo sljedeći dan.
