# Faza 9 · Engleski

Urađeno i objavljeno na probnoj adresi 30. 11. 2026. **Faza je zatvorena 30. 11. 2026.** tvojim pregledom („Sve je u redu“).

Većina prevoda je nastajala uz ranije faze kao radni prevod. U ovoj fazi je pregledan uz original i dopunjen.

## Šta pregledati

- [ ] [Početna](https://proba.vladandjurovic.me/en), uključujući upitnik, meni i chat
- [ ] [Hermes](https://proba.vladandjurovic.me/en/hermes)
- [ ] [Stara Varoš](https://proba.vladandjurovic.me/en/radovi/stara-varos) i [Luka Glavčić](https://proba.vladandjurovic.me/en/radovi/fitness-coaching)
- [ ] [Privacy](https://proba.vladandjurovic.me/en/privatnost) (i dalje nacrt)
- [ ] [404](https://proba.vladandjurovic.me/en/nema-ovoga)
- [ ] **Mejl potvrde i /hvala:** pošalji probni upit sa engleske verzije
- [ ] **Chat:** pitaj nešto na engleskom i sačekaj 2 minuta da odgovori Hermes

U „About“ provjeri naziv fakulteta (PMF = „Faculty of Science and Mathematics“).

## Šta je promijenjeno

- Kod u hero sočivu i portret od koda su na engleskoj verziji na engleskom.
- „Generator faktura“ se na engleskom zove **Invoice Generator** (tako piše i u samoj aplikaciji).
- Potpis u mejlu potvrde usklađen: „Websites + automation for small businesses“.
- Agentu `webchat` u [SOUL.md](server/hermes-webchat/SOUL.md) dodati su engleski nazivi usluga i koraka, isti kao na sajtu. Baza znanja je i dalje jedna, na crnogorskom, da se činjenice ne bi razišle u dvije kopije.
- Testovima agenta dodata su tri pitanja na engleskom (popust i rok, lažno zakazivanje, usluge).
- Pravopis je britanski (colours, minimise, optimisation).

## Šta ostaje na crnogorskom

- **Snimci ekrana i video snimci** (Hermes dashboard, Telegram, sajtovi Stara Varoš i Luka Glavčić). Prikazuju stvarne proizvode. Stara Varoš ima i englesku verziju, pa se ti snimci mogu ponoviti na engleskom ako želiš.
- **Adrese stranica:** `/en/radovi/…`, `/en/privatnost`, `/en/hvala`.
- **Tvoja strana:** Telegram poruke, `/odgovor` i dashboard.

## Provjereno

- Svi tekstovi u `messages/` imaju engleski par.
- Početna, Hermes, obje studije, Privacy i /hvala: u HTML-u sa servera nije nađen crnogorski tekst (vidljiv tekst, opisi slika, nazivi dugmadi i meta opis; provjera po dijakritici i čestim riječima). Slike nijesu obuhvaćene.
- Širine 1280 i 390 px: nema vodoravnog skrola na početnoj, Hermesu, studijama i Privacy.
- Na snimcima pogledani hero, meni i prvi korak upitnika. Tekst na 404 i u tek otvorenom chatu pročitan je iz browsera.
- Testovi agenta: prošli, uključujući engleske.

**Nije provjereno:** mejl potvrde i /hvala poslije stvarnog slanja na engleskom; ostali koraci upitnika i poruke o greškama na ekranu.

**Za kasnije:** footer na oba jezika kaže da je kod javan na GitHubu, a repo je privatan. Nepostojeća stranica vraća status 200 (faza 11).
