# Jutarnji izvještaj, 1. 12. 2026.

**Sajt nije lansiran.** Na glavnom domenu i u DNS-u ništa nije mijenjano. Sve izmjene su na probi: https://proba.vladandjurovic.me. Sliku „za radom“ i sve za Lukin sajt nijesam dirao.

## Šta sam uradio

### Na sajtu (objavljeno na probu)
1. **Greška na uskim telefonima:** na širini 320 px, uz uključeno „smanji pokrete“, tekst u sekciji „Problem“ izlazio je van ekrana. Popravljeno, a na toj širini sam malo zbio i nacrtani telefon.
2. **/privatnost, oba jezika:** dodat odjeljak **„Pravni osnov i da li morate dati podatke“**, jer to traži član 20 zakona. U dio o chatu dodata je rečenica da ga mlađi od 18 koriste samo uz saglasnost roditelja (to traže OpenAI uslovi).
3. **/privatnost:** uklonio sam žutu oznaku „šablon ugovora“, jer nacrt šablona sada postoji. Natpis „Nacrt od 1. 12.“ je ostao.

### Na serveru
4. **Chat:** dopisao sam mu da Generator faktura i Mojito imaju demo, a da Generator počinje prijavom. Poslije toga je test agenta prošao bez ijednog pada (potrošio je malo OpenAI kredita).

Hermes dashboard, Caddy, DNS i bazu nijesam mijenjao.

### Pripremljeno za tebe
| Fajl | Šta je |
|---|---|
| [faza-12-lansiranje.md](faza-12-lansiranje.md) | osvježen spisak, sa tačnim koracima za dan lansiranja i povratak |
| [pravno/pitanja-za-pravnika.md](pravno/pitanja-za-pravnika.md) | pitanja za pravnika i knjigovođu |
| [pravno/evidencija-zbirki.md](pravno/evidencija-zbirki.md) | podaci za prijavu Agenciji, postupak za zahtjeve i mjesečno brisanje |
| [pravno/ugovor-o-obradi-podataka.md](pravno/ugovor-o-obradi-podataka.md) | šablon ugovora za „Izvještaje i predloge“ |
| [faza-12-cloudflare.md](faza-12-cloudflare.md) | plan za Cloudflare i spisak svih DNS zapisa |
| [faza-12-pretraga.md](faza-12-pretraga.md) | prijedlog pojmova i naslova (**nije primijenjen**) |
| `server/lansiranje.py` | priprema koda za lansiranje; bez `--primijeni` samo pokazuje izmjene |

Pravne nacrte je napisao AI i **niko ih nije pravno provjerio**.

Uz to sam ispravio naziv modela chata u skripti za Hermes dashboard (stajao je stari), da se pri lansiranju ne vrati na pregled.

## Šta sam provjerio

| Provjera | Rezultat |
|---|---|
| Build, lint, provjera tipova (prije izmjena) | bez grešaka; poslije izmjena build i lint prolaze |
| Paketi (`npm audit`, bez razvojnih) | 0 poznatih ranjivosti |
| Linkovi, sidra, slike, naslovi i opisi, oba jezika | nema neispravnih; `/hvala` bez podataka o upitu nema svoj H1 u početnom HTML-u, a stranica je skrivena od pretraživača |
| Vanjski linkovi (demo, Cal.com, GitHub, studije) | sve provjerene adrese se otvaraju; LinkedIn nijesam provjeravao |
| Pristupačnost (axe) na 4 širine i u obje teme | 0 nalaza (prije popravke za 320 px) |
| Upitnik, chat i zaštita od spama, sa lažnim servisima | 9/9, 18/18, 11/11 |
| Automatsko brisanje poslije 12 mjeseci | oba posla u bazi aktivna, po jedno pokretanje 30. 11., bez greške |
| Proba poslije objave | stranice i linkovi rade, sigurnosna zaglavlja su tu, `noindex` je i dalje tu |
| Buduća Caddy postavka za glavni domen | prošla `caddy validate` na privremenoj kopiji, koju sam obrisao |

**Nijesam provjerio:** pravi telefon i Safari za noćašnje izmjene, ni brzinu (Lighthouse). Na probi nijesam slao upit ni poruku u chat, da te ne budim obavještenjima.

## Šta sam saznao, a nijesmo znali
1. **Prijava Agenciji.** Zakon u članu 27 traži obavještenje **prije** uspostavljanja automatske zbirke podataka, a upiti i chat to po svemu sudeći jesu. Za fizičko lice kazna je 150–2.000 €. Zbirke na probi već postoje.
2. **Iznošenje podataka:** član 42 tačka 8 možda pokriva servise čiji ugovori imaju standardne klauzule, pa saglasnost Agencije za njih ne bi trebala. Za Telegram takav ugovor nijesam našao.
3. **DNS:** pri lansiranju se mijenja **samo jedan zapis** (`@`), jer `www` prati njega.
4. **Stari sajt:** na domenu je bar od 28. 11. samo Hostingerova parking stranica.

## Moje nedoumice (reci šta da ispravim)

1. **Research i Career.** Na sajtu piše da su postavljeni, ali nijesam našao dokaz da redovno rade: nemaju zakazanih poslova, Research ima jednu sesiju (26. 11.), a Career nijednu. Hoćeš li ih pokrenuti ili da ih vratim u „U pripremi“?
2. **Pravni osnovi na /privatnost** su moj izbor. Neka ih pravnik potvrdi. Zakon traži i adresu, a piše samo „Nikšić“.
3. **Natpis „Nacrt“ na /privatnost:** lansiraš li s njim ili čekaš pravnika?
4. **Registracija djelatnosti:** nijesi preduzetnik, a nudiš plaćene usluge. Ne znam šta ti je dozvoljeno; to je prvo pitanje za pravnika i knjigovođu. Isto utiče na uslugu „Izvještaji i predlozi“.
5. **Bazu chata** sam dopunio poslije tvog „tačno je“ (samo rečenica o demo verzijama). Ako ne želiš, vraćam.
6. **Prijedlog naslova** nijesam primijenio, jer sam ranije rekao da bez tvog odobrenja ne mijenjam. Ciljaš li Crnu Goru, region ili šire?
7. **Cloudflare:** predlažem poslije lansiranja.
8. **OpenAI:** predlažem da automatsko dopunjavanje ostane (limit 10 $ mjesečno). Uslovi ograničavaju pristup na podržane zemlje, a chat sada ne blokira nikoga.
9. **Server:** SSH prijava lozinkom je po ranijoj provjeri uključena, a `fail2ban` nije aktivan. Preporučujem da to sredimo **prije** lansiranja. Nijesam dirao, jer to traži tvoje odobrenje i provjeru da ti ključ radi.
10. **Šablon ugovora:** rokovi i podobrađivači su u zagradama, jer usluga još nije izvedena ni za jednog klijenta.
11. **Sočivo:** koraci 01 i 02 stoje preko slova prvog reda naslova. Crtaju se iznad slova; ako ti smeta, pomjeriću ih.

## Šta čeka tebe
1. Poslati pitanja pravniku i knjigovođi.
2. Odgovoriti na nedoumice 1, 3, 6 i 9.
3. Pogledati na telefonu /privatnost i sekciju „Problem“ na probi.
4. Kad budeš spreman, reći „da, lansiraj“. Prije izmjene DNS-a pokazaću ti staru i novu vrijednost i sačekati potvrdu.

## Za svaki slučaj
- Izmjene sam commitovao i pushovao na privatni GitHub repo. Prije slanja sam ih pretražio na ključeve i lozinke.
- Kod servera, Hostinger DNS-a i Supabase-a samo sam čitao, osim objave sajta na probu i dopune chat agenta. Iz baze nijesam čitao upite ni poruke.
- Za provjeru starog sajta domen sam potražio u javnoj arhivi Wayback Machine, a vlasnika njegove IP adrese na ipinfo.io.
- Za čitanje zvaničnih stranica (OpenAI, zakon, Cloudflare) koristio sam pomoćne agente samo za čitanje.
- Remote Control procese nijesam dirao.
