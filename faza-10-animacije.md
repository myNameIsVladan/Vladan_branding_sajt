# Faza 10 · Animacije i završna obrada

Urađeno i objavljeno na probnoj adresi 30. 11. 2026. **Faza je zatvorena 30. 11. 2026.** tvojim pregledom, poslije izmjena za S.05, stranice /radovi i animacije radova na telefonu. Spisak pregleda ostaje za provjeru poslije većih izmjena.

## Tvoj pregled

Na https://proba.vladandjurovic.me, na **telefonu**:

- [ ] Uvod u heroju: riječi izlaze redom, portret izranja.
- [ ] Skrol kroz početnu: ništa ne ostaje prazno i ništa ne trza ni zastaje.
- [ ] „Kako to izgleda“: linija se crta, čvorovi i prikazi se pale.
- [ ] Radovi: svaki se otvara dok skroluješ, a tekst uđe kad je skoro otvoren. Usluge se prevlače prstom.
- [ ] Upitnik: novi korak ulazi sa strane. Česta pitanja se otvaraju.
- [ ] Klik na studiju ili Hermes: limeta zavjesa s nazivom stranice. „Nazad“ je bez zavjese.

Na **računaru** (ovo se procjenjuje osjećajem, plan-animacija.md, 7):

- [ ] **Usluge:** sekcija se zakači i paneli idu vodoravno. Da li je predugo? Da li poravnanje na panel „vuče“?
- [ ] **Radovi:** svaki rad raste do punog ekrana. Pet radova je pet kačenja. Da li je predugo skrolovati?
- [ ] **Zavjesa:** da li je ritam dobar?
- [ ] „Kako razmišljam“ i sočivo u heroju.

## Dodato poslije prvog pregleda

- **Stranica [/radovi](https://proba.vladandjurovic.me/radovi)** ([engleski](https://proba.vladandjurovic.me/en/radovi)): svi radovi u mreži, bez kačenja. „Radovi“ u meniju vode na nju, a na početnoj je ispod radova dugme „Svi radovi“. Uvodna rečenica je nova, pa je pregledaj.
- **S.05:** animacija sada kreće kad su koraci u ekranu.

## Šta je dodato

Hero uvod i blaga paralaksa portreta · kačenje usluga · radovi koji rastu do punog ekrana, sa oznakom „Pogledaj“ uz kursor · linija toka · linija u „Saradnja“ (koraci se pojavljuju kako linija stiže do njih; poslije tvoje primjedbe pokreće se kasnije, da se vidi) · naslovi iz maske i tihi ulasci · kolaž koji kasni za skrolom · koraci upitnika · harmonika · zavjesa između stranica · /hermes (dijagram, tok zadatka, „Moj dan“) · studije (snimci se otkrivaju) · 404 · ikonica teme.

Meni, chat, header, S.01, S.02 i /hvala su imali animacije od ranije.

## Odstupanja od plana

- **Upitnik:** stari korak ne izlazi animacijom, samo novi ulazi. Tako dugme i tastatura ne čekaju.
- **Radovi na telefonu:** na tvoj zahtjev (30. 11.) otvaraju se na skrol, bez kačenja, umjesto blagog uvećanja iz plana. Tekst je i dalje preko slike (odobren izgled iz faze 5), a ne ispod nje.
- **Oznaka „Pogledaj“** postoji samo na radovima koji imaju link (Generator i Mojito ga još nemaju).
- **Usluge se ne kače** na ekranima užim od 1024 px ili nižim od 620 px, niti kad sadržaj ne stane u visinu. Tada se prevlače kao ranije.
- **Zavjese nema** kad se link otvori tasterom Enter, ni pri promjeni jezika.
- **Česta pitanja** se glatko otvaraju samo u pregledačima koji to podržavaju; u ostalima odmah.

## Popravljeno pri provjerama

- **Performanse:** linije koje prate skrol pomjeraju se direktno (ne preko CSS promjenljive na roditelju); zavjesa ide preko Web Animations API; skinut stalni `will-change` sa velikih slojeva.
- **Telefon:** nema sivog bljeska na dodir, dugmad imaju stanje pritiska, dugi pritisak ne obilježava tekst dugmeta, vodoravno prevlačenje ne prelazi na stranicu, boja trake pregledača prati temu.
- **Teški podaci** (chat, `/odgovor`, `/hvala`, širine 320 i 1280 px): nema prelivanja, a ubačen HTML se prikazuje kao tekst. Za vrlo dugo ime na /hvala naslov je sada manji.

## Šta je provjereno, a šta nije

**Provjereno** u Chromeu bez prozora, na računaru: poslije skrola kroz sedam stranica (širina računara, telefona i uz „smanji pokrete“) nijedan provjeravani sadržaj nije ostao nevidljiv i nema vodoravnog skrola; kačenje, strelice, linije, radovi, zavjesa, „nazad“ i link na sidro sa druge stranice.

**Nije provjereno:** pravi telefon; Safari i Firefox; 60 sličica u sekundi na prosječnom Android telefonu; osjećaj (trajanja i ritam); „Pogledaj“ i paralakse pravim mišem.
