# Faza 12 · Lansiranje

**Sajt ide na `vladandjurovic.me` samo uz tvoje izričito „da“.** Ovaj spisak je pripremljen 1. 12. 2026.; ništa na glavnom domenu nije mijenjano.

## Stanje domena (provjereno 1. 12. 2026.)

| Adresa | Sada |
|---|---|
| `vladandjurovic.me`, `www` | A zapis `2.57.91.91`; sa ovog računara adresa ne odgovara ni na HTTP ni na HTTPS |
| `proba`, `analitika` | `89.116.139.39` (naš server) |
| `hermes` | nema A zapisa |
| Serveri imena | `hyperion.dns-parking.com`, `atlas.dns-parking.com` |
| Mejl (MX) | Google Workspace. **Ne dira se.** |

Caddy na serveru već drži portove 80 i 443, a blokovi za glavni domen su zakomentarisani u `server/caddy/Caddyfile`.

## 1. Odluke i poslovi koji su tvoji

- [ ] **Privatnost:** tekst je usklađen 1. 12. (detalji niže). Ostaje nacrt dok ne uradiš ovo:
  - **Šablon ugovora o obradi podataka** za klijente (jedina preostala oznaka na stranici).
  - **Pravni pregled**, posebno iznošenje podataka iz Crne Gore: po čl. 41 i 42 Zakona, za države van EU/EEA i bez liste EU (npr. za OpenAI, Resend, Cal.com, Telegram) treba saglasnost Agencije ili neki od izuzetaka. Treba provjeriti i ostale obaveze rukovaoca i da li je u međuvremenu donesen novi zakon.
  - **Brisanje kopija:** tekst obećava da kopije upita u mejlu i Telegram obavještenja brišeš ručno poslije 12 mjeseci.
  - **Rok:** na zahtjev posjetioca odgovara se najkasnije za 15 dana (čl. 43 i 44).
- [x] **Chat:** bazu znanja i granice agenta ([SOUL.md](server/hermes-webchat/SOUL.md)) potvrdio si 1. 12. Prije prvog klijenta za „Izvještaje i predloge“ treba šablon ugovora o obradi podataka (stavka iznad).
- [ ] **OpenAI:** pregledaj uslove korišćenja API-ja i odluči hoće li ostati automatsko dopunjavanje kredita.
- [x] **Fotografija „za radom“:** po tvojoj odluci (1. 12.) sadašnja slika ide i uživo, sa oznakom da je privremena. Zamijenićeš je kad snimiš pravu.
- [x] **Generator faktura i Mojito:** dodata dugmad za demo (1. 12.). Generator počinje prijavom. Linkovi ka kodu nijesu dodati.
- [x] **Luka Glavčić:** po tvojoj odluci (1. 12.) dugme za sada ostaje, iako pregledna verzija ima dijelove označene kao primjer.
- [x] **/hermes:** usklađeno sa serverom 1. 12. (raspored po `pai_conversation.py`, 4 postavljena agenta i 6 u pripremi, bez tvrdnje o tvrdom limitu). Tvrdnje o tome kako Chief provjerava rad i o nivoima dozvola nijesu provjerene sa servera.
- [ ] **Research i Career:** na sajtu su po tvojoj odluci prikazani kao postavljeni. Prije lansiranja potvrdi da stvarno rade; ako ne rade, vraćamo ih u „U pripremi“.
- [x] **LinkedIn:** po tvojoj odluci (1. 12.) ostaje sadašnja adresa profila.
- [x] **Mejl:** poruke na `kontakt@` i `contact@` stižu (tvoja provjera, 1. 12.).
- [ ] **Stari Webflow sajt:** gdje je sada i da li se gasi ili preusmjerava.
- [ ] **Cloudflare (zaštita od DDoS-a):** da li ga uvodimo pri lansiranju. Traži promjenu servera imena i pažljivo prenošenje svih DNS zapisa, uključujući mejl.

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

1. Kod: izbaciti `proba` iz `ANALYTICS.domains` (`sajt/lib/site.ts`), u `server/docker-compose.yml` postaviti `SITE_URL: https://vladandjurovic.me`; objava.
2. Caddy: otkomentarisati blokove `vladandjurovic.me` i `www`, uz kopiju stare postavke i provjeru prije učitavanja.
3. DNS: **prije izmjene pokazujem tačne stare i nove zapise** i čekam potvrdu. Mijenjaju se samo A zapisi za `@` i `www` na `89.116.139.39`; MX i TXT ostaju.
4. Provjera: HTTPS certifikat, sve stranice na oba jezika, 404, da **nema** zaglavlja `noindex`, mapa sajta, slike za dijeljenje, upitnik i chat.
5. Na serveru `sh telegram-webhook.sh https://vladandjurovic.me`; na računaru `sh server/hermes-dashboard/instaliraj.sh https://vladandjurovic.me`.
6. Proba: odlučiti da li se gasi ili ostaje (sa `noindex`).

Povratak ako nešto ne valja: vratiti stare A zapise i kopiju Caddy postavke.

## 4. Poslije lansiranja

- [ ] Google Search Console: potvrda domena i prijava `https://vladandjurovic.me/sitemap.xml`.
- [ ] PageSpeed na pravom domenu; SEO se očekuje 100 jer nema zabrane indeksiranja.
- [ ] Pregled analitike (Umami) i potrošnje OpenAI poslije nekoliko dana.
- [ ] Pojmovi za pretragu i naslovi (ranije predloženo).
- [ ] Linkovi na mrežama.
- [ ] Studija Luka Glavčić kad redizajn bude uživo.

## Zaseban posao na serveru (nije uslov za lansiranje)

SSH prijava lozinkom je uključena, a `fail2ban` nije aktivan. Mijenja se samo uz tvoje odobrenje.
