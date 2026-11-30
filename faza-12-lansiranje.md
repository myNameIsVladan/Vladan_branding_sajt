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
- [ ] **Chat:** pročitaj bazu znanja i granice agenta ([SOUL.md](server/hermes-webchat/SOUL.md)).
- [ ] **OpenAI:** pregledaj uslove korišćenja API-ja i odluči hoće li ostati automatsko dopunjavanje kredita.
- [ ] **Fotografija „za radom“** je privremena i ima oznaku. Pošalji pravu ili odluči da se taj kadar izbaci. Isto važi za druge privremene (AI) slike.
- [ ] **Generator faktura i Mojito:** da li imaju adresu demo verzije ili koda koju želiš da prikažeš.
- [ ] **Luka Glavčić:** dugme u studiji vodi na nezavršeni pregled (`pages.dev`). Ostaje, uklanja se ili se čeka objava.
- [ ] **/hermes:** potvrdi koji agenti stvarno rade i da li je opis dana tačan.
- [ ] **LinkedIn:** link je privremen.
- [ ] **Mejl:** pošalji po jednu poruku na `kontakt@` i `contact@` i potvrdi da stižu.
- [ ] **Stari Webflow sajt:** gdje je sada i da li se gasi ili preusmjerava.
- [ ] **Cloudflare (zaštita od DDoS-a):** da li ga uvodimo pri lansiranju. Traži promjenu servera imena i pažljivo prenošenje svih DNS zapisa, uključujući mejl.

### Odakle su podaci o privatnosti (1. 12. 2026.)

- OpenAI API: [your data](https://developers.openai.com/api/docs/guides/your-data) (bez treniranja bez odobrenja, zapisi do 30 dana), [ugovor o obradi](https://openai.com/policies/data-processing-addendum/).
- [Resend DPA](https://resend.com/legal/dpa), [Google DPA](https://cloud.google.com/terms/data-processing-addendum) (pročitan djelimično), [Cal.com privatnost](https://cal.com/privacy). Da li su ti ugovori za tvoj nalog prihvaćeni, nije provjereno.
- Server: Holandija (javni podaci o IP adresi). Supabase: Frankfurt (iz faze 7). Telegram: nije provjeravano.
- Zakon: [prečišćeni tekst 77/24](https://www.cbcg.me/slike_i_fajlovi/fajlovi/fajlovi_brzi_linkovi/propisi/zakoni/ostali_zakoni/zakon_o_zastiti_podataka_o_licnosti_prec_tekst_77-24.pdf), kontakt Agencije sa [azlp.me](https://www.azlp.me/me/kontakt). U vijestima se pominje prijedlog novog zakona.
- Tehnički zapisi agenta (`webchat/logs/agent.log`) čuvaju početke poruka i ne brišu se poslije 7 dana; tekst to sada kaže. Moguće je dodati noćno brisanje starih redova.

## 2. Provjere prije lansiranja

- [ ] **Pravi telefon:** brzina, skrol, hero, animacije, upitnik, chat i preuzimanje iz Telegrama.
- [ ] **Safari** (iPhone ili Mac): nije provjeren nijednom.
- [ ] **Upitnik do kraja:** poslati pravi probni upit (baza, mejl potvrde, Telegram, stranica /hvala). Poslije izmjena iz faza 11 i 12 nije slat.
- [ ] **Zakazivanje razgovora** preko Cal.com.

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
