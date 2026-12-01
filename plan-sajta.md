# Plan sajta: Vladan Đurović

> **Istorijski dokument.** Sajt je lansiran 1. 12. 2026. Dio odluka je kasnije promijenjen (chat, rokovi, mejl, repo). Trenutno stanje: [CLAUDE.md](CLAUDE.md).

**Status:** ✅ **plan je odobren 28. 11. 2026.** U toku su faza 0 (Vladanova lista: [faza-0.md](faza-0.md)) i faza 1 (skice logoa: [logo-skice.html](logo-skice.html)).
**Osnova:** [brend-brief.md](brend-brief.md) (strategija) i [vizuelni-pravac.md](vizuelni-pravac.md) (izgled, reference, fotografije).

Oznake:
- **V** = radi Vladan, **C** = radi Claude, **V+C** = radimo zajedno
- ✅ = dogovoreno
- ❓ = treba odluka
- ⚠️ = rizik ili zavisnost

---

## 1. Dogovorene odluke

| Tema | Odluka |
|---|---|
| Ime brenda | ✅ **Vladan Đurović** (lično ime) |
| Domen | ✅ **vladandjurovic.me** (samo .me; dostupnost se provjerava pri kupovini) |
| Mejl | ✅ Na domenu: `kontakt@vladandjurovic.me` na crnogorskoj verziji, `contact@vladandjurovic.me` na engleskoj (oba su aliasi za `vladan@`, 29. 11. 2026) |
| Pozicioniranje | ✅ „Sajt koji radi umjesto vas“: sajt + automatizacija za male biznise |
| Publika sajta | ✅ **Samo klijenti.** Zaposlenje se ne pominje, a za poslodavce služe LinkedIn i CV. |
| Fokus | ✅ Vladan, ono što nudi i problemi koje rješava. Radovi su dokaz. |
| Struktura | ✅ Duga početna + studije slučaja + stranica o Hermesu |
| Paleta | ✅ A: papir `#F3F1EB`, tinta `#141414`, limeta `#C6F432`, tamno `#171A12` |
| Logo | ✅ **G0 iz [logo-skice-4.html](logo-skice-4.html):** „Vladan / Đurović“ u dva reda, malim slovima, Mona Sans 850 (širina 110 %). Na svijetloj pozadini prezime stoji na limeta traci (sa jednakim razmakom gore i dolje), a na tamnoj su slova prezimena u limeti. Favicon su inicijali VĐ, sa Đ u limeti. |
| Portret za hero | ✅ **DSC_0063**, uz retuš (tačka na zidu, sjenka) ili uklonjenu pozadinu |
| Layout | ✅ Hero: tekst lijevo, portret desno · meni preko cijelog ekrana · svijetlo + 2 tamne sekcije · suptilna mreža svuda |
| Sekcije | ✅ Redoslijed kao u planu · Problem kao poruke koje stižu · usluge na horizontalnom skrolu · radovi se uvećavaju na skrol |
| Animacije | ✅ Umjereno, 3 velika momenta, bez preloadera, zavjesa u limeti između stranica (detalji u sekciji 4a) |
| Tehnologija | ✅ Next.js + GSAP |
| Hosting | ✅ **Hostinger VPS** (Docker + Caddy). **Hermes se seli na isti VPS.** |
| Kod | ✅ Javni repozitorij na GitHubu |
| Forma | ✅ Sopstveni kod: API ruta → mejl klijentu + Telegram Vladanu + upis u bazu |
| Live chat | ✅ Odgovara Vladan. Ako se ne javi za **2 minuta**, preuzima **Hermes agent** („Client“), a Vladanu stiže poruka na **Telegram**. Vladan odgovara **i iz Telegrama i iz Hermes dashboarda**. |
| Cijene | ✅ **Nema cijena na sajtu.** Cjenovnik definišemo posebno, a Hermes agent okvirne raspone daje tek kad ih Vladan odredi. |
| Saradnja | ✅ Ponuda **24–72 h** poslije razgovora, pregled na **svakoj fazi** projekta, **30 dana** podrške uključeno |
| Mreže u footeru | ✅ GitHub i LinkedIn |
| Lansiranje | ✅ Sve odjednom: oba jezika, sve stranice |
| Rok | ✅ Bez čvrstog roka. Kvalitet ispred brzine, a rokove dajemo po fazama. |
| Jezici | ✅ Crnogorski (primarno, na `/`) i engleski (na `/en`) |
| Odgovor na upit | ✅ U roku od 24 sata |
| Ne prikazujemo | ✅ Casino, Veseraj Alba, projekte sa kurseva (Natours, Forkify i sl.) |
| Radovi | ✅ Pet radova, svi na uvećanju na skrol: Stara Varoš (neutralno, bez tvrdnje da je naručen) · Luka Glavčić (lukaglavcic.com) · Hermes · Generator faktura · Mojito landing (oba vode na demo i GitHub, bez oznake i bez tvrdnje da su naručeni) |
| Usluga 04 | ✅ „Administracija i izvještaji“, bez faktura i fiskalnih računa |

---

## 2. Mapa sajta

```
/                          Početna (crnogorski)
/radovi                    Svi radovi na jednom mjestu (dodato 30. 11. 2026)
/radovi/stara-varos        Studija slučaja
/radovi/fitness-coaching   Studija slučaja (redizajn; link na lukaglavcic.com kad bude uživo)
/hermes                    Moj AI tim: kako sam ga napravio (treća „studija“)
/hvala                     Poslije slanja forme: automatizacija „uživo“
/privatnost                Kako čuvam podatke iz forme i chata
/404

/en/...                    Isto, na engleskom
```

**Radovi na startu:** Stara Varoš, Fitness Coaching (postojeća verzija koju je Vladan radio) i Hermes. Kad redizajn fitnes sajta bude uživo, studija se ažurira i dobija dio „prije/poslije“.

---

## 3. Globalni elementi

### Mreža i razmaci
- 12 kolona, maksimalna širina 1440 px
- Margine: 40 px (desktop), 24 px (tablet), 16 px (telefon)
- Testira se na 375, 768, 1024 i 1440 px
- ✅ Tanke vertikalne linije mreže **svuda, vrlo suptilno** (u svijetlim i tamnim sekcijama), kao „nacrt sistema“ iza svega
- ✅ Ritam: **dominira svijetli papir**, a tamne su samo S.04 „Kako to izgleda“ i S.07 „Hermes“

### Tipografija
| Uloga | Font | Desktop → telefon |
|---|---|---|
| Hero naslov | Inter Tight 800 | 92 → 44 px |
| Naslov sekcije | Inter Tight 800 | 64 → 36 px |
| Akcent riječi | Instrument Serif italic | prati naslov |
| Tekst | Inter Tight 400/500 | 18 → 16 px |
| Oznake | JetBrains Mono, velika slova | 12 px |

Fontovi se hostuju lokalno, sa latin-ext podskupom (č, ć, š, ž, đ).

### Header i meni ✅ (minimalno + meni preko ekrana)
- Lijevo: logo. Desno: status *● Nikšić · Slobodan za nove projekte*, CG / EN, dugme **[Meni]** i malo limeta dugme **[Pošaljite upit]** (predlog, da poziv na akciju bude stalno vidljiv)
- **Meni preko cijelog ekrana** (kao kod Landa): ogromni linkovi Usluge · Radovi · Hermes · O meni · Kontakt, sa mono brojevima (01–05). Dole su mejl, GitHub, LinkedIn i jezik.
- Otvaranje menija: panel klizne odozgo, a linkovi izlaze red po red iz maske
- Na telefonu: logo + [Meni]. Status i dugme za upit su u meniju.
- Header se sakrije pri skrolu nadolje i vrati pri skrolu nagore

### Live chat (donji desni ugao)
- Dugme sa statusom: *„Vladan je tu“* (zelena tačka) ili *„Odgovara Hermes, Vladan se javlja uskoro“*
- Detaljan tok je u sekciji 8.

### Footer
- Ogroman natpis „Vladan Đurović“ ili znak preko cijele širine
- Linkovi: GitHub, LinkedIn, mejl
- Jezik, © 2026, Privatnost
- Bez CV-a i bez poruke za poslodavce (odluka 19)

### Pristupačnost
- Limeta nikad nije boja teksta na svijetloj pozadini
- Vidljiv fokus za tastaturu, kontrast teksta najmanje 4,5:1
- Animacije se gase kad je uključeno „smanji pokrete“
- Chat radi i bez miša i čitačem ekrana

---

## 4. Početna stranica, sekcija po sekcija

### S.00 · Hero
- **Sadržaj:** oznaka `S.00 · SAJT + AUTOMATIZACIJA ZA MALE BIZNISE`, naslov „Sajt koji *radi* umjesto vas.“ (sa limeta markerom), podnaslov, dugmad **„Pošaljite mi šta vam oduzima vrijeme →“** i „Zakažite razgovor od 30 min“, a ispod „Kratka forma · odgovor u roku od 24 sata“.
- **Desktop:** tekst u lijevih 7 kolona, portret DSC_0063 (4:5) u desnih 5. Preko portreta su linije toka: 01 UPIT → 02 AUTO ODGOVOR → 03 OBAVJEŠTENJE → 04 TERMIN ✓.
- **Telefon:** tekst i dugmad prvo, portret ispod, preko cijele širine.
- **Animacija:** naslov se otkriva red po red, linija toka se iscrta, oznake iskaču redom. Portret ima blag paralaks.

### S.01 · Problem: „Gdje vaš biznis gubi vrijeme?“ ✅ (poruke koje stižu)
- **Sadržaj:** ekran telefona na kojem dok skrolujete stižu ilustrativne poruke klijenata, sa vremenom u mono fontu: `23:40` „Koliko košta?“ · `23:52` „Imate li termin za subotu?“ · `00:15` „Da li radite nedjeljom?“ · ... Na dnu se broji: **„3 bez odgovora“**. Na kraju sekcije ekran se „prebaci“ u verziju sa sistemom: na svaku poruku stigne odgovor sa ✓. Zaključak: „Sve to može da radi samo.“
- **Desktop:** naslov lijevo stoji (sticky), telefon desno, a poruke stižu kako se skroluje.
- **Telefon:** naslov gore, telefon ispod, a poruke stižu kad sekcija uđe u ekran (bez kačenja).
- **Animacija:** poruka uđe odozdo sa blagim skaliranjem, brojač „bez odgovora“ raste. Pri prebacivanju odgovori stižu brzo, jedan za drugim.

### S.02 · Kako razmišljam
- **Sadržaj (nacrt):** „Ne počinjem od boja i fontova. Počinjem od pitanja gdje vaš posao gubi vrijeme. Sajt koji samo lijepo izgleda je trošak. Sajt koji prima upite, zakazuje i odgovara je zaposleni koji ne spava.“ Ispod je potpis.
- **Animacija:** riječi prelaze iz sive u crnu dok skroluješ, a „zaposleni koji ne spava“ dobija limeta marker.

### S.03 · Šta dobijate
- **Sadržaj:** 01 Sajt koji prodaje · 02 Rezervacije i podsjetnici · 03 Automatski odgovori (uključujući chat agenta kao na ovom sajtu) · 04 Administracija i dokumenti · 05 Izvještaji i predlozi (analitika sajta i Instagrama, dodato 28. 11. 2026) · 06 Podrška i nadogradnja (30 dana uključeno, zatim mjesečno održavanje uz mjesečni izvještaj). Svaka stavka se otvara i pokazuje *prije → poslije* i šta je uključeno. **Bez cijena.**
- ✅ **Desktop: horizontalni skrol.** Sekcija se zakači, a pet usluga prolazi vodoravno dok se skroluje nadolje. Svaka usluga je panel visine ekrana: krupan broj (01–05), naziv, *prije → poslije* i šta je uključeno. Na dnu je traka napretka (1/5 … 5/5).
- **Telefon:** bez kačenja. Paneli se prevlače prstom vodoravno, sa tačkicama ispod (ili vertikalni niz, odluka u dizajnu).
- **Ovo je wow momenat #2.**

### S.04 · Kako to izgleda (ključni momenat)
- **Sadržaj:** upit stiže → klijent dobija mejl → Vladan dobija Telegram poruku → termin je u kalendaru. Uz svaki korak je mali prikaz interfejsa.
- ✅ **Bez kačenja.** Tamna sekcija u kojoj se dijagram crta korak po korak dok normalno skroluješ (linija prati skrol, čvorovi se pale u limeti, prikazi interfejsa iskaču).
- **Desktop:** tekst koraka lijevo, dijagram desno. **Telefon:** vertikalna vremenska linija.
- **Dodatak:** „Probajte i sami: pišite u chat dolje desno.“ Chat na sajtu je živi primjer.

### S.05 · Kako izgleda saradnja
1. **Razgovor** (30 min, besplatno): lista mjesta gdje gubite vrijeme
2. **Prijedlog i ponuda** (u roku od 24–72 h poslije razgovora): plan, cijena i rok
3. **Dizajn i izrada**: pregled i vaše odobrenje na kraju svake faze (dizajn → izrada → prije lansiranja)
4. **Lansiranje i podrška**: obuka za korištenje + **30 dana podrške uključeno**, zatim mjesečno održavanje po dogovoru
- **Desktop:** četiri kolone povezane linijom. **Telefon:** vertikalno.

### S.06 · Radovi ✅ (uvećanje na skrol)
- **Sadržaj:** Stara Varoš, Fitness Coaching i Hermes. Svaki rad ima sliku ili kratak video, jednu rečenicu problema, oznake i link „Pogledajte kako sam radio →“.
- **Desktop:** svaki rad počinje kao manja kartica u sredini ekrana i, dok skroluješ, raste do punog ekrana (sekcija je zakačena dok traje rast). Kad je rad preko cijelog ekrana, preko njega se pojave naziv, rečenica problema i dugme. Tako redom za sva tri rada.
- **Telefon:** bez kačenja. Kartica se blago uveća kad uđe u ekran, a tekst je ispod slike.
- **Brzina:** slike u modernim formatima i pravim veličinama, a video se učitava tek kad se sekcija približi.
- **Ovo je wow momenat #3.**

### S.07 · Moj AI tim (Hermes)
- **Sadržaj:** „Moj AI tim se zove *Hermes*.“ Kartice agenata: Chief, Learning, Accountability i **Client (onaj koji vam odgovara u chatu)** kao aktivni, a Research i Career kao „u izradi“. Screenshot dashboarda u okviru „editora“. Link na `/hermes`.
- **Desktop:** tamna sekcija. **Telefon:** kartice se prevlače vodoravno.

### S.08 · O meni
- **Sadržaj:** tekst iz briefa, kolaž fotografija sa ličnim bilješkama, potpis i činjenice u mono fontu: *Nikšić, Crna Gora · 2 godine IT-a na PMF-u · Next.js, TypeScript, AI*.
- ✅ **Kolaž:** Kotor, trg · žuta uličica · osmijeh ispod drveta · Karnak, pogled nagore · svadbena fotografija, isječena tako da je Vladan u fokusu i da se drugi ljudi ne prepoznaju (ako to ne može bez lica drugih, ta fotografija izostaje) · fotografije za radom (Vladan ih šalje uskoro)
- ✅ **Video iz Karnaka:** element kolaža, kratka petlja bez zvuka (komprimovano, učitava se tek kad se sekcija približi, a kad je uključeno „smanji pokrete“ prikazuje se statična slika)
- Nikšić: nema fotografije, pa lokalni pečat nosi Kotor

### S.09 · Za koga radim (dodato 28. 11. 2026)
- **Sadržaj:** tamna sekcija sa centralnim tekstom „Ne radim sa svima. Radim sa ljudima koji svoj posao shvataju ozbiljno i žele da raste.“, dvije kolone „Za vas je ako / Nije za vas ako“ i dugme ka upitniku. Tekst je u `tekstovi/pocetna.md`.
- **Zašto ovdje:** posjetilac je upravo upoznao Vladana (O meni), pa je pitanje „da li sam ja klijent za njega“ prirodan sljedeći korak. Česta pitanja zatim uklanjaju posljednje sumnje prije upitnika.
- **Pravilo:** filtrira se stav (ozbiljnost, uključenost), a ne obim posla, pa su klijenti kojima treba samo sajt dobrodošli. Bez lažne oskudice i odbrojavanja.

### S.10 · Česta pitanja
- **Pitanja:** Koliko košta? *(odgovor: „Zavisi od obima. Poslije razgovora od 30 minuta dobijate tačnu ponudu.“)* · Koliko traje? · Šta ako nemam tekstove i slike? · Ko održava sajt poslije? · Da li radite i van Crne Gore? · Šta ako već imam sajt? · Ko mi odgovara u chatu?
- **Raspored:** lista koja se otvara (harmonika), u dvije kolone na desktopu.

### S.11 · Kontakt: „Šta vam oduzima vrijeme?“
- **Forma:** ime, mejl, telefon (neobavezno), šta vam treba (više izbora), opis problema, saglasnost.
- **Desno:** „Šta se dešava kad pošaljete“ (potvrda na mejl odmah, Vladan obaviješten, odgovor u roku od 24 sata) + alternative: zakažite razgovor (Cal.com), chat, mejl.
- **Poslije slanja:** `/hvala` pokazuje automatizaciju „uživo“ (✓ potvrda poslata · ✓ Vladan obaviješten · ✓ upit zabilježen).

---

## 4a. Pravila pokreta (animacije) ✅

- **Intenzitet:** umjereno, sa tri velika momenta: **hero** (linija toka se iscrta), **usluge** (horizontalni skrol) i **radovi** (uvećanje na skrol). Sve ostalo su suptilni ulasci.
- **Zakačene sekcije:** samo usluge i radovi (i sticky naslov u „Problemu“). Dijagram toka se crta bez kačenja. Na telefonu se kačenja gase.
- **Preloader:** nema. Hero animacija je uvod.
- **Naslovi:** red po red, iz maske (red izlazi odozdo iza nevidljive ivice), sa malim kašnjenjem između redova.
- **Prelaz između stranica:** zavjesa u limeti pređe preko ekrana i otkrije novu stranicu, sa nazivom stranice u mono fontu. Kratko (ispod 0,8 s).
- **Kursor:** običan. Nad radovima se pojavi mala limeta oznaka „Pogledaj“ koja prati kursor.
- **Glatki skrol:** Lenis.
- **Tehnička pravila (Emil):** animiraju se samo `transform` i `opacity`, krivulje „ease-out“ za ulaske, bez animacija na radnjama sa tastature, a sve se gasi kad je uključeno „smanji pokrete“. Tačne krivulje i trajanja određuju se u fazi 3.

---

## 5. Studija slučaja (šablon)
1. Hero: naziv, jedna rečenica problema, uloga, godina, link
2. Polazna situacija
3. Ključne odluke i zašto
4. Prikaz: slike i snimci, desktop + telefon
5. Automatizacija (ako postoji)
6. Rezultat: stvarni podaci ili „šta mjerimo“, bez izmišljenih brojki
7. Sljedeći rad + CTA

| Studija | Imamo | Fali |
|---|---|---|
| Stara Varoš | Živ sajt, kod, snimci i dva videa sa živog sajta (`dizajn/assets/sv-*`) | Priča kako je nastao (po želji) |
| Fitness Coaching | Redizajn (pregledna verzija, 28. 11. 2026) | Snimci i dva videa su urađeni sa preview.luka-glavcic.pages.dev. Kasnije: link na objavljen sajt i podaci. |
| Hermes (/hermes) | README, arhitektura | Screenshotovi dashboarda, Telegram primjeri |

Sadržaj se piše u MDX fajlovima, po jedan za svaki jezik.

---

## 6. Logo i identitet

- ✅ **Odluka:** logo je **samo ime i prezime**, bez znaka, u fontu **Mona Sans** (28. 11. 2026)
- Istorija skica: [logo-skice.html](logo-skice.html) (Inter Tight, znakovi) → [fontovi.html](fontovi.html) (izbor fonta) → [logo-skice-2.html](logo-skice-2.html) (Mona Sans) → [logo-skice-3.html](logo-skice-3.html) (dva reda + boje)
- ✅ **Izabrano (28. 11. 2026): G0.** Dva reda, lijevo poravnato, malim slovima, Mona Sans 850 / širina 110 %. Svijetla verzija: „Vladan“ u tinti, „Đurović“ na limeta traci. Tamna verzija: „Vladan“ u boji papira, „Đurović“ slovima u limeti.
- **Pravilo trake:** jednak razmak iznad najvišeg slova i ispod osnovne linije (10 % veličine slova) i mali razmak od reda iznad, tako da traka nikad ne dodiruje ime
- ✅ **Finalni fajlovi** su u folderu [logo/](logo/pregled.html): logo u dva reda i u jednom redu (svijetla i tamna verzija, slova pretvorena u oblike), `favicon.svg`, `favicon.ico`, PNG ikone (16/32/48, apple-touch 180, 192, 512) i svijetli favicon. Generator i mjerenja su u `logo/izvor/`.
- ✅ **Font za sajt:** `fonts/MonaSans[wdth,wght].ttf` (Google Fonts verzija, OFL). Isti fajl je korišten za logo.
- **Preostalo u fazi 1:** OG šablon (slika za dijeljenje), pravi se u fazi 3 sa dizajnom
- **Favicon i mala mjesta:** inicijali VĐ u istim bojama kao logo
- **Na kraju:** SVG fajlovi (slova pretvorena u oblike, da ne zavise od fonta), favicon set i slike za dijeljenje (OG)

---

## 7. Forma (tehnički)

```
Forma → API ruta (Next.js)
          ├─ provjera + zaštita od spama
          ├─ upis u bazu
          ├─ mejl potvrda klijentu (sa kontakt@vladandjurovic.me)
          ├─ Telegram poruka Vladanu
          └─ /hvala sa „živim“ štikliranjem
```
Ako neki korak ne uspije, upit se ipak čuva, a posjetilac ne vidi grešku.

---

## 8. Live chat sa Hermes agentom

```
Posjetilac piše u chat
   → poruka se čuva i Vladanu odmah stiže Telegram obavještenje sa linkom na razgovor
   → Vladan odgovori u roku od 2 min?  DA → razgovor vodi Vladan
                                       NE → preuzima Hermes „Client“ agent
   → Vladan može preuzeti razgovor u bilo kom trenutku
```

**Hermes agent smije:**
- da odgovara na pitanja o uslugama, **samo na osnovu baze znanja** (tekstovi sa sajta + Vladanove napomene), bez izmišljanja;
- da daje okvirne cijene, **ali tek kad Vladan definiše cjenovnik**. Do tada kaže da cijena zavisi od obima i nudi razgovor;
- da prikuplja podatke o upitu (ime, kontakt, problem) i upisuje ih kao upit iz forme;
- da zakazuje razgovor kroz slobodne termine (Cal.com).

**Hermes agent ne smije:** da obećava rokove, popuste ni bilo šta van baze znanja. Kad ne zna, kaže to i predaje razgovor Vladanu.

**Gdje Vladan odgovara:** na oba mjesta.
- **Telegram** za brz odgovor sa telefona: odgovor na poruku bota ide posjetiocu.
- **Hermes dashboard** za cijeli razgovor, istoriju i preuzimanje od agenta.

⚠️ **Zavisnosti:**
- Hermes je sada u fazi 1. Agent „Client“ je planiran za fazu 2, pa ovo znači proširenje Hermesa.
- **Hermes se seli na Hostinger VPS**, gdje radi i sajt (zadatak u fazi 4).
- Chatu treba veza u realnom vremenu (npr. Supabase Realtime, koji Hermes već koristi kao bazu).
- Privatnost: posjetilac na početku chata vidi da mu može odgovoriti AI agent. Razgovori se čuvaju i to piše na stranici /privatnost.

---

## 9. Tehnološki spisak

| Dio | Izbor | Status |
|---|---|---|
| Okvir | Next.js (App Router) + TypeScript | ✅ |
| Animacije | GSAP + ScrollTrigger | ✅ |
| Hosting | Hostinger VPS, Docker + Caddy | ✅ |
| Repozitorij | Javni, na GitHubu | ✅ |
| Glatki skrol | Lenis (gasi se kad je uključeno „smanji pokrete“) | ✅ |
| Stilovi | Tailwind CSS | ✅ |
| Jezici | next-intl | ✅ |
| Studije slučaja | MDX | ✅ |
| Slanje mejlova | Resend, sa domena vladandjurovic.me | ✅ |
| Baza + realtime chat | Supabase (već u Hermesu) | ✅ |
| Obavještenja | Telegram bot (Hermes već ima grammY) | ✅ |
| Zakazivanje | Cal.com | ✅ |
| Analitika | Umami na istom VPS-u, bez kolačića (pa i bez cookie bannera) | ✅ |
| Mejl sanduče | Google Workspace (od 30. 11. 2026, prije Hostinger mail) | ✅ |

---

## 10. Faze i poslovi

Svaka faza se završava **pregledom i Vladanovim odobrenjem**. Rokovi se daju po fazama, bez čvrstog datuma lansiranja.

### Faza 0 · Materijali, nalozi, cjenovnik
| Posao | Ko |
|---|---|
| Dodatne fotografije u folder `slike za sajt` + potpis rukom | V |
| Kupovina domena vladandjurovic.me i Hostinger VPS-a | V |
| Mejl sanduče na domenu | V (C daje uputstvo) |
| Nalozi: Resend, Supabase, Telegram bot, Cal.com, analitika | V (C daje uputstvo korak po korak) |
| **Cjenovnik:** okviri cijena za usluge (za ponude i Hermes agenta, ne za sajt) | V+C |
| Screenshotovi i snimci: Stara Varoš, Fitness, Hermes | V+C |
| Odgovori na preostala ❓ pitanja | V |

### Faza 1 · Logo i identitet
| Posao | Ko |
|---|---|
| Skice: samo ime + ime sa znakom (tri smjera), svijetlo/tamno, male veličine | C |
| **Izbor i dorada** | V |
| Finalni SVG, favicon set, OG šablon | C |

### Faza 2 · Tekstovi (crnogorski) · ODOBRENA 28. 11. 2026
Nacrt 1 (28. 11. 2026) je u folderu `tekstovi/`: [pocetna.md](tekstovi/pocetna.md), [studije-slucaja.md](tekstovi/studije-slucaja.md), [sistemske-poruke.md](tekstovi/sistemske-poruke.md) i [privatnost.md](tekstovi/privatnost.md) (nacrt, za pravnu provjeru). Otvorena mjesta su označena sa ❓.

| Posao | Ko |
|---|---|
| Svi tekstovi početne, studija slučaja, /hermes, /hvala, /privatnost, 404, mejlova | C |
| Baza znanja za Hermes agenta (usluge, proces, česta pitanja) | C, V dopunjava |
| **Pregled i zaključavanje tekstova** | V |

### Faza 3 · Dizajn · ZAVRŠENA 29. 11. 2026 (sve stranice, meni, chat i plan animacija su odobreni)
Tekstovi su odobreni 28. 11. 2026. Žičani okviri su odobreni 28. 11. 2026 ([dizajn/zicani-okviri.html](dizajn/zicani-okviri.html)).
Detaljan dizajn početne je u [dizajn/pocetna.html](dizajn/pocetna.html), a renderi su u `dizajn/pocetna-desktop.jpg` i `dizajn/pocetna-telefon.jpg`. Dizajn sistem je u [dizajn/dizajn-sistem.md](dizajn/dizajn-sistem.md), a materijali (retuširan portret, kolaž, video, snimci radova) u `dizajn/assets/`. Dizajn je odobren osim heroja, koji je redizajniran 28. 11. 2026:
- **Cinematic hero:** izdvojen portret u sredini, riječi naslova oko njega, a kursor je sočivo kroz koje se vidi tamni wireframe „sistem“ (`assets/hero-portret.webp`, `assets/hero-sistem.webp`). Uz to idu paralaksa, topografske linije u pozadini i filmski uvod (slova iz maske, portret iz zamućenja, sočivo jednom pređe preko lica). Na telefonu sočivo samo polako kruži preko portreta, a prati i prst.
- **Header bez statusa** „Slobodan za nove projekte“.
- **Tamna verzija sajta:** prekidač u headeru, a izbor se pamti.
- Renderi: `dizajn/pocetna-desktop.jpg`, `dizajn/pocetna-desktop-tamna.jpg`, `dizajn/pocetna-telefon.jpg`, `dizajn/hero-socivo.jpg`.

Druga runda izmjena (28. 11. 2026):
- **Hero, uklapanje:** portret je kolorno usklađen sa paletom (crne podignute na tintu, topliji tonovi, mekše ivice), uz studijsko svjetlo iza figure, kontaktnu sjenku, vinjetu i filmsko zrno preko cijele scene. Drugi red riječi stoji ispred figure.
- **Hero, sočivo:** kroz sočivo se vidi portret sastavljen od znakova koda (canvas, znakovi se stalno mijenjaju) i kod u pozadini. Na telefonu mali krug sam luta po heroju.
- **Problem:** pravi telefon sa aplikacijom za poruke (lista razgovora, obavještenje sistema, donja traka) i prekidač „bez sistema / sa sistemom“.
- **Sajt, automatizacija ili oboje:** novi podnaslov heroja, izbor u uslugama (Sve / Samo sajt / Samo automatizacija / Sajt + automatizacija), novo često pitanje i prvo pitanje upitnika.
- **Kontakt je upitnik** u 7 koraka (5 pitanja, opis, kontakt) sa završnim „živim“ štikliranjem. Zamjenjuje formu iz S.11 (ranije S.10), a odgovori idu u isti tok (baza, mejl, Telegram).

Treća runda (28. 11. 2026):
- **Nova usluga „Izvještaji i predlozi“:** agent prati analitiku sajta (Umami, ili Google Analytics i Search Console ako ih klijent ima) i Instagram profila (profesionalni nalog, preko Meta-inog API-ja) i jednom sedmično ili mjesečno šalje kratak izvještaj sa tri predloga šta popraviti. Agent ne piše objave. Na sajtu: panel 05 u uslugama (oznaka AUTOMATIZACIJA), rečenica u podršci, dva česta pitanja, nova opcija u 3. koraku upitnika i pasus u politici privatnosti. Usluga se samo opisuje: primjeri se dodaju tek kad bude urađena za prvog klijenta.
- **Prije prvog klijenta za izvještaje:** Meta-in pregled aplikacije i provjera biznisa (bez toga radi samo Vladanov Instagram) i šablon ugovora o obradi podataka.
- **Hero:** portret je potamnjen (dublje crne, tamnije lice), a sjenka figure je premještena na `.stage`, jer ju je animacija uvoda poništavala.
- **Saradnja:** podnaslov „Ovo je vaš brend, ne moj…“ i traka „Vaš brend · Vaše odluke · Uvijek znate gdje smo“ ispod koraka (klijent je uključen cijelo vrijeme).
- **Live chat kao usluga:** panel 03 je sada „Live chat i automatski odgovori“, sa dugmetom „Isprobajte: chat na ovom sajtu radi isto →“, a napomena u chatu kaže da je chat i primjer usluge.
- **Nova sekcija S.09 „Za koga radim“** poslije O meni: centralni tekst koji filtrira klijente i vodi ka upitniku. Česta pitanja su sada S.10, a kontakt S.11.
- **Kontakt:** „Nešto drugo“ u koracima 2 i 3 otvara polje za upis; korak 7 nema sažetak odgovora; blok pored upitnika je redizajniran sa akcentom na zakazivanje poziva (mali kalendar, na sajtu Cal.com), a mejl je samo u footeru.
- **Hero, dno:** umjesto da se gubi samo figura, cijela scena (figura, svjetlo, vinjeta) se pri dnu postepeno utapa u boju stranice (`.fog`). Na telefonu magla ide preko dna portreta (`.stage::after`), a sjenka figure je ugašena. Vladan je potvrdio da je portret dovoljno taman.

Početna je odobrena 28. 11. 2026.

**Studija slučaja (28. 11. 2026):** dizajn je u [dizajn/studija-stara-varos.html](dizajn/studija-stara-varos.html), sa renderima `dizajn/studija-*.jpg`. Prikaz koristi stvarne snimke i dva kratka videa sa živog sajta (skrol kroz otkrivanje zgrade i prelazak preko lođa), koji se puštaju samo kad su na ekranu, a uz „smanji pokrete“ stoje na posteru. **Odobrena 28. 11. 2026.**

**Studija Luka Glavčić (28. 11. 2026):** Vladan je odlučio da se rad predstavlja preko redizajna (pregled: https://preview.luka-glavcic.pages.dev/, još nije gotov), jer je bolji od prve verzije. Dizajn je u [dizajn/studija-luka-glavcic.html](dizajn/studija-luka-glavcic.html) (isti šablon, renderi `dizajn/studija-luka-*.jpg`, snimci `dizajn/assets/lk-*`). Video „Kako radimo“ (telefon prati četiri koraka) i video upitnika koji preporuči paket. Sekcija „Rezultati“ sa Lukinog sajta se **ne prikazuje**, jer su tamo još primjeri, a ne stvarni klijenti. Status na stranici: „Redizajn u izradi“; kad bude objavljen, link ide na lukaglavcic.com i dodaje se poređenje sa prvom verzijom. Kartica na početnoj je dobila novu sliku i tekst. **Odobrena 28. 11. 2026.**

**/hermes (28. 11. 2026):** dizajn je u [dizajn/hermes.html](dizajn/hermes.html) (renderi `dizajn/hermes-*.jpg`). Podaci su iz Hermesove dokumentacije (`Desktop/agenti_za_produktivnost`: README, architecture.md, user-guide.md): agenti i faze, dnevni raspored, nivoi dozvola, budžet, izbor modela i 68 testova. Sekcije: tamni hero sa okvirom dashboarda, Zašto, dijagram agenata i tok zadatka, Moj dan sa Hermesom, šest odluka, Prikaz (dashboard + Telegram) i tehnologije, faze 1–4, Za vaš biznis, sljedeći rad Generator faktura, poziv. Snimci dashboarda i Telegrama su prazna mjesta dok ih Vladan ne pošalje. Hermes aplikacija nije pokretana, jer `.env` vodi na pravu bazu i Telegram bota. Kartice i linkovi na početnoj i u studijama vode na /hermes. Vladan je rekao da se na /hermes vraćamo kasnije (28. 11. 2026).

**/hermes, snimci (29. 11. 2026):** Vladan je uradio redizajn dashboarda kao Hermes dodatak „Personal AI OS“ (`agenti_za_produktivnost/hermes-dashboard`, dodatak `pai-os`). Snimci su napravljeni lokalno, bez pravog Hermesa: mali Node server u scratchpadu služi pravi `dist/index.js` i `style.css` dodatka nad prilagođenom kopijom `example-data` (bez oglasa, CV-a i „Zaposlenje“ cilja; Career je „Prilike za saradnju“) i lažnim Kanbanom. Snimci: `dizajn/assets/hm-dash-pregled.jpg` (tamna, Pregled), `hm-dash-ceka.jpg` (Čeka tebe), `hm-dash-zadaci.jpg`, `hm-dash-pregled-svijetla.jpg`. Telegram poruka „Jutarnji plan“ je nacrtana u HTML-u (`hm-telegram.jpg`), sa istim zadacima kao dashboard. Ubačeni su u /hermes (hero i Prikaz, uz natpis „Prikaz sa probnim podacima“), na početnu (kartica rada 03 i sekcija Hermes) i u „Sljedeći rad“ na studiji Luka. `hermes.html` je od sada mijenjan direktno (generator `make_hermes.py` u scratchpadu više nije aktuelan).

**/hermes, tekst usklađen sa novim Hermesom (29. 11. 2026, Vladanov zahtjev):** sistem je preseljen sa sopstvene TypeScript aplikacije (68 testova, radila samo dok je laptop upaljen) na platformu **Hermes Agent** u Dockeru na Hostinger VPS-u, sa Vladanovim dashboard dodatkom „Personal AI OS“. Stranica sada kaže: radi 24/7 na serveru; 9 agenata (Chief, Learning i Accountability rade; Client, Research, Career, Project, Business i Execution su u pripremi); odobrenja kroz tablu zadataka; nova odluka „Pitanje na vrh“ i „Selidba bez izmišljanja“; tehnologije „Sada“ i „Prva verzija“; dnevni ritam 80/25/15. Telegram poruka prati pravilo „pitanje na vrh“. Tekst je u `tekstovi/studije-slucaja.md`, a mjesta za provjeru su označena sa ❓ (koji agenti stvarno rade, da li je Research u pilotu, ritam 80/25/15). **Odobreno 29. 11. 2026.**

**Male stranice (28. 11. 2026):** [dizajn/hvala.html](dizajn/hvala.html), [dizajn/404.html](dizajn/404.html) i [dizajn/privatnost.html](dizajn/privatnost.html), sa renderima `dizajn/hvala-*`, `404-*`, `privatnost-*` i pregledom `dizajn/male-stranice.jpg`. /hvala: tri stavke se štikliraju redom (0,6 s), a desno je kartica „Iza kulisa“ koja istovremeno prikazuje mejl potvrdu, Telegram poruku Vladanu i zapis u bazi (tekstovi iz `tekstovi/sistemske-poruke.md`; ime „Ana“ i vremena su primjer, a na sajtu dolaze stvarni podaci ili se vremena izostavljaju). 404: tamna stranica sa linijom toka koja se prekida kod „STRANICA ?“ i limeta lukom nazad na početnu. /privatnost: nacrt iz `tekstovi/privatnost.md`, sa sadržajem lijevo (prati čitanje), tabelama koje se na telefonu slažu u kartice i oznakama PROVJERITI na mjestima sa ❓. Footer, chat i saglasnost u upitniku sada vode na /privatnost. **Odobrene 29. 11. 2026.**

**Meni i chat (29. 11. 2026):** sva stanja su na jednoj stranici, [dizajn/meni-i-chat.html](dizajn/meni-i-chat.html) (renderi `dizajn/meni-chat-*.jpg`, `meni-otvoren.jpg`, `chat-stanja.jpg`, `chat-demo.jpg`). Stranica radi i uživo: pravi meni i chat sa dva demo toka (Vladan odgovori / Hermes preuzme; 2 minuta traju 6 sekundi).
- **Header:** na vrhu providan, 84 px; poslije skrola 64 px sa zamućenom pozadinom; sakrije se pri skrolu nadolje, vrati se nagore. Na telefonu: logo, tema, Meni.
- **Meni:** tamni panel klizne odozgo, linkovi izlaze red po red. Miš na linku utiša ostale i desno prikaže pregled (usluge, tri rada, mali dijagram Hermesa, fotografija, upitnik), a ispod je poziv (upit / razgovor ili chat). Dole: mejl, GitHub, LinkedIn, Nikšić, Privatnost. Status „slobodan za nove projekte“ je izbačen i iz menija. Na telefonu su u meniju i dugme za upit, chat, jezik i tema, a „Ovdje ste“ označava trenutnu stranicu.
- **Dugme za chat:** Vladanova fotografija sa limeta tačkom; kad odgovara Hermes, fotografija je siva, a ispred nje je znak „H“. Pregled odgovora i broj nepročitanih samo kad je posjetilac već pisao.
- **Chat prozor (9 stanja):** prvo otvaranje sa tri brza pitanja; čekanje Vladana (traka odbrojava 2 min); Vladan odgovara („piše…“); Hermes preuzima (sistemska linija, oznaka AI i limeta rub na porukama); Hermes predaje (mejl u samom chatu, termini kao dugmad); Vladan se uključuje; van mreže; kucanje; prekinuta veza. Na telefonu chat ide preko cijelog ekrana. Avatar je `dizajn/assets/avatar-vladan.jpg` (isječak hero portreta, cijela glava; Vladan je tražio da slika bude udaljenija).
- Postojeće stranice (`pocetna.html`, studije, male stranice) još imaju staru verziju menija i chata; nova se prenosi pri izradi u kodu (faza 4 i faza 8).

**Odobreno 29. 11. 2026.**

**Plan animacija (29. 11. 2026):** [dizajn/plan-animacija.md](dizajn/plan-animacija.md), sa probnim animacijama u [dizajn/animacije.html](dizajn/animacije.html) (krivulje, naslov iz maske, dugmad, limeta zavjesa, paragraf koji se ispisuje, dijagram koji se crta, rad koji raste; dugme „Usporeno 4×“). Tokeni: `--ease-out` 0.23, 1, 0.32, 1 (zadano), `--ease-in-out` 0.77, 0, 0.175, 1 (zavjesa, panel menija), `--ease-drawer` 0.32, 0.72, 0, 1 (chat na telefonu); trajanja 120 / 180 / 240 / 450 / 600 / 800 / 1100 ms; razmak u grupi 40 / 60 / 120 ms. Pravila: Esc zatvara meni i chat odmah, hover samo na mišu, „smanji pokrete“ gasi pomjeranje, kačenje i Lenis, a na telefonu nema kačenja. **Odobreno 29. 11. 2026.** Sljedeće: povratak na /hermes.

| Posao | Ko |
|---|---|
| Žičani okviri svih stranica (desktop + telefon) | C |
| **Pregled žičanih okvira** | V |
| Detaljan dizajn u HTML-u sa pravim tekstovima, logom i portretom | C |
| Dizajn chat prozora (stanja: Vladan je tu / Hermes odgovara / predaja razgovora) | C |
| Plan animacija za svaku sekciju | C |
| Retuš portreta DSC_0063 / uklanjanje pozadine | C |
| **Pregled dizajna** | V |

### Faza 4 · Postavka projekta · ZAVRŠENA 29. 11. 2026
| Posao | Ko |
|---|---|
| Next.js, TypeScript, stilovi, fontovi, jezici, GSAP/Lenis, javni repo | C |

**Urađeno 29. 11. 2026** (render: `dizajn/faza4-okvir.jpg`):
- **Paketi:** gsap 3.15 (ScrollTrigger, SplitText, CustomEase), @gsap/react, lenis 1.3, next-intl 4.16.
- **Jezici:** crnogorski je primarni, bez prefiksa (`/`), a engleski je na `/en` (next-intl, `proxy.ts`, oznaka jezika `cnr`, a `<html lang="sr-Latn-ME">`). Tekstovi su u `sajt/messages/cnr.json` i `en.json`; engleski je radni prevod dok faza 9 ne bude urađena.
- **Fontovi:** Mona Sans je lokalni (`next/font/local`; za sajt smanjen u `app/fonts/VDSans.woff2`, pravi ga `fonts/izvor/make_web_font.py` iz originala u `fonts/`), a Instrument Serif i JetBrains Mono idu preko `next/font/google`, koji ih pri buildu preuzme i servira sa našeg domena (latin-ext).
- **Tokeni:** paleta A, tamna tema (`data-theme`, pamti se u `localStorage` „tema“, bez treptanja pri učitavanju) i tokeni pokreta su u `app/globals.css`. shadcn promjenljive su mapirane na paletu, a GSAP krivulje su u `lib/gsap.ts`.
- **Komponente** (`components/site/`): header (sakriva se na skrol), meni preko ekrana sa pregledom i fokusom (Esc zatvara odmah), footer, prekidači teme i jezika, glatki skrol (Lenis, isključen uz „smanji pokrete“).
- **Početna** je privremeni okvir sa sidrima; sekcije dolaze u fazi 5. `/lab` je preseljen u `app/[locale]/lab`.
- **Provjera:** build, TypeScript i lint (osim postojećeg `BlurText.tsx` iz React Bitsa) su prošli; header, meni, tema i `/en` su provjereni u headless Chromeu.
- **Docker + Caddy (29. 11. 2026):** `sajt/Dockerfile` (standalone, bez root korisnika), `server/docker-compose.yml`, `server/Caddyfile` (HTTPS, zaglavlja, probna adresa sa noindex, blok za pravi domen zakomentarisan), `server/objavi.sh` i uputstvo `server/README.md`. Standalone build je provjeren lokalno, a `/lab` u produkciji vraća 404. Docker nije probao lokalno (nema ga na računaru); prvi pravi build je na serveru.
- **Server (29. 11. 2026):** nije običan VPS, nego Hostinger paket APP 2 (managed app sa Hermesom, root SSH, 89.116.139.39). Sajt ide na isti server. Jedan zajednički Caddy (`server/caddy/` → `/docker/caddy`) služi i Hermes dashboard i sajt; port 80 sada drži Hermes, a prebacivanje je opisano u `/docker/caddy/PREBACIVANJE.md`. Probna adresa: `proba.vladandjurovic.me` (novi DNS zapis, glavni domen se ne dira).
- **Urađeno 29. 11. 2026:** DNS zapis `A proba → 89.116.139.39` (TTL 300); sajt je izgrađen i radi na serveru (`/opt/vladan-sajt`, kontejner zdrav, vidljiv samo unutar servera). Repo je privatan, pa se kod šalje sa računara skriptom `server/objavi.sh`.
- **Probna objava radi (29. 11. 2026):** Caddy je preuzeo port 80 i 443, Hermes dashboard radi kao prije, a sajt je na https://proba.vladandjurovic.me (noindex). Rezervna kopija: `/root/backup-2026-11-29` na serveru.
- **Umami (29. 11. 2026):** radi na https://analitika.vladandjurovic.me (isti server, baza samo interna, tajne samo na serveru), sajt šalje posjete (skripta `s.js`, bez kolačića). Lozinku je promijenio Vladan.
- **Faza 4 je zatvorena 29. 11. 2026** (Vladan: „Da, faza 5“).
| Tokeni, osnovne komponente, header, meni, footer | C |
| Docker + Caddy konfiguracija za Hostinger VPS, probna objava na privremenoj adresi | V+C |
| Selidba Hermesa na Hostinger VPS (sa Hetznera, ako tamo radi) + Umami na istom serveru | V+C |
| **Pregled** | V |

### Faza 5 · Početna stranica · ZAVRŠENA 29. 11. 2026

- **Urađeno 29. 11. 2026:** S.00 Hero (odobren, sa optimizacijom za Firefox i sočivom koje se samo kreće na telefonu/tabletu), S.01 Problem i S.02 Kako razmišljam. Na Vladanov zahtjev S.01 i S.02 već imaju animacije na skrol iz plana animacija; ostale sekcije se rade po fazama (animacije u fazi 10). S.03 Šta dobijate i S.04 Kako to izgleda su u kodu (bez animacija; kačenje i crtanje linije u fazi 10). Pominjanje chata u S.03 i S.04 je sakriveno dok chat ne postoji (faza 8, CHAT_ENABLED). S.05–S.11 su takođe u kodu, pa su sve sekcije početne prenesene; Vladan ih je pregledao i odobrio 29. 11. 2026, i objavljene su na proba adresi. Do kasnijih faza: radovi su bez dugmadi dok nema linkova (WORKS), upitnik na kraju nudi slanje mejlom (faza 7), nema kalendara dok nema Cal.com (CALL_URL), a chat se ne pominje.
| Posao | Ko |
|---|---|
| Sekcije S.00 do S.11, prvo bez animacija | C |
| **Pregled** poslije hero-a i poslije svake 2–3 sekcije | V |

### Faza 6 · Studije slučaja i /hermes · ZAVRŠENA 29. 11. 2026

- **Urađeno:** šablon studije (`sajt/components/study/`, tekstovi u `sajt/content/studije/<jezik>/*.mdx`, spisak u `lib/studies.ts`) i **Stara Varoš** (`/radovi/stara-varos`, CG + EN), čeka pregled. Popravljen je `proxy.ts` iz faze 4: matcher je imao jednu kosu crtu, pa rutiranje jezika nije radilo ni za jednu putanju osim početne. Stara Varoš je odobrena 29. 11. 2026. Urađeni su i **Fitness Coaching** (`/radovi/fitness-coaching`) i **/hermes** (tekst u `sajt/content/hermes/`); Vladan ih je odobrio i objavljene su na proba adresi. Kartice radova, S.07 i meni vode na njih.
| Posao | Ko |
|---|---|
| Šablon + Stara Varoš, Fitness Coaching, /hermes | C |
| **Pregled** | V |

### Faza 7 · Forma i automatizacija · ZAVRŠENA 30. 11. 2026

- **Test prošao 30. 11. 2026** na probnoj adresi (baza, mejl potvrde, Telegram, /hvala). Mejl domena je na Google Workspaceu. **Kod urađen 29. 11. 2026** ([faza-7-kljucevi.md](faza-7-kljucevi.md)): API ruta `sajt/app/api/upit` (provjera, zamka za botove, ograničenje broja slanja), Supabase (`server/supabase/upiti.sql`, brisanje poslije 12 mjeseci), mejl potvrde (Resend, CG/EN), Telegram obavještenje, `/hvala`, `/privatnost` (nacrt sa oznakama za provjeru) i 404. Upit je primljen ako je upisan u bazu ili je stigao na Telegram; inače upitnik nudi slanje mejlom. Provjereno lokalno sa lažnim servisima. Cal.com je povezan 30. 11. 2026. (`CALL_URL`); probno zakazivanje je prošlo (kalendar `vladan@`, Google Meet, obavještenja). Besplatni plan čuva podatke u SAD-u, što piše na `/privatnost`. Nepostojeća adresa prikazuje 404 stranicu sa `noindex`, ali sa statusom 200 (streaming u Next.js-u); provjeriti u fazi 11.
| Posao | Ko |
|---|---|
| Forma, API ruta, baza, Resend, Telegram, /hvala, /privatnost | C |
| **Test:** Vladan šalje probni upit | V |

### Faza 8 · Live chat + Hermes agent „webchat“

- **Zatvorena 30. 11. 2026.** Vladanovim testom ([faza-8-chat.md](faza-8-chat.md)). Izmjene u odnosu na plan: na chat odgovara novi deseti profil `webchat` (ne „Client“, koji u Hermesu služi za traženje klijenata), bez alata; model ide preko Codex prijave (OpenAI, ne Anthropic). Umjesto Supabase Realtime, chat prozor pita server svake 2,5 s, da javni ključevi nemaju pristup bazi. Agent ne vidi kalendar: nudi dugme ka Cal.com umjesto termina u chatu. Status „Vladan je tu“ piše samo kad se Vladan stvarno javio.
| Posao | Ko |
|---|---|
| Chat prozor na sajtu (realtime) | C |
| Telegram obavještenje + odgovaranje iz Telegrama + chat inbox u Hermes dashboardu | C |
| Pravilo od 2 minuta i predaja razgovora agentu | C |
| „Client“ agent u Hermesu: baza znanja, granice, prikupljanje upita, Cal.com | C |
| Testovi agenta: pitanja van baze znanja, pokušaji da obeća cijenu ili rok, zlonamjerne poruke | C |
| **Test:** Vladan glumi klijenta | V |

### Faza 9 · Engleski

- **Zatvorena 30. 11. 2026.** Vladanovim pregledom ([faza-9-engleski.md](faza-9-engleski.md)).

| Posao | Ko |
|---|---|
| Prevod svih stranica, mejlova i baze znanja agenta | C |
| **Pregled** | V |

### Faza 10 · Animacije i završna obrada

- **Zatvorena 30. 11. 2026.** Vladanovim pregledom ([faza-10-animacije.md](faza-10-animacije.md)).

| Posao | Ko |
|---|---|
| Animacije po planu iz faze 3 | C |
| Provjera po Emilovim pravilima (review-animations, animation-performance) | C |
| mobile-native i break-ui provjere | C |
| **Pregled na pravom telefonu** | V |

### Faza 11 · Provjera kvaliteta

- **Urađeno 30. 11. 2026, zatvoreno 1. 12. 2026.** ([faza-11-kvalitet.md](faza-11-kvalitet.md)); provjera na Safariju prelazi u fazu 12. Cilj brzine 90+ nije dostignut na svim stranicama; brojevi su u dokumentu.

| Posao | Ko |
|---|---|
| Brzina (Lighthouse 90+ na telefonu), pristupačnost, kontrast | C |
| SEO: naslovi, opisi, OG slike, sitemap, strukturisani podaci | C |
| Chrome, Safari, Firefox, desktop + telefon | V+C |
| **Pregled:** lista grešaka je prazna | V |

### Faza 12 · Lansiranje
| Posao | Ko |
|---|---|
| Domen na VPS, SSL, produkcija | V+C |
| Analitika, Google Search Console | V+C |
| Stari Webflow sajt preusmjeriti ili ugasiti | V |
| Ažurirati linkove na mrežama | V |
| **Lansiranje samo uz izričito Vladanovo „da“** | V |

**Poslije lansiranja:** kad redizajn fitnes sajta bude uživo, ažurira se studija slučaja (prije/poslije, podaci).

---

## 11. Preostale odluke

Nema ih. Sve odluke su donesene 28. 11. 2026. Otvoreni su samo poslovi iz faze 0 (fotografije, kupovina domena i VPS-a, nalozi, cjenovnik), a izbor logoa dolazi u fazi 1.
