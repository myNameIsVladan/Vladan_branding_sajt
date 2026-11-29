# Faza 0 · Lista za Vladana

Plan je odobren 28. 11. 2026. Ovo su poslovi koje radiš ti, većinom kupovine i nalozi koje Claude ne smije otvarati umjesto tebe. Za svaki korak kad dođeš do njega, traži detaljno uputstvo.

**Stanje 28. 11. 2026:** domen ✅, logo ✅, fotografije djelimično. Sljedeće: VPS, cjenovnik, priča o Staroj Varoši.

Redoslijed je bitan: domen i VPS su prvi, jer ostali nalozi zavise od domena.

---

## 1. Domen i server
- [x] **Domen `vladandjurovic.me`** je registrovan 28. 11. 2026. preko Hostingera (važi do 28. 11. 2028). Trenutno je na Hostingerovim parking DNS serverima.
- [x] **Hostinger VPS postoji** (Vladan ga već ima). SSH ključ `~/.ssh/id_ed25519` je napravljen na laptopu 28. 11. 2026. i čeka da se doda u hPanel.
- [ ] ~~Kupi Hostinger VPS.~~ Na njemu će raditi sajt (Next.js), Hermes i Umami analitika. Predlog: Ubuntu LTS, najmanje 2 vCPU i 4 GB RAM-a (Hermes + sajt + Umami u Dockeru). Tačan paket biramo zajedno prije kupovine, prema aktuelnim cijenama.
- [x] Javi kad je VPS aktivan: dalje idemo zajedno (SSH ključ, Docker, Caddy, domen).
  - **Pregled servera (28. 11. 2026, samo čitanje, ništa nije mijenjano):** `89.116.139.39`, Hostinger paket **APP 2** (upravljana aplikacija „Hermes Agent“ v0.23.4, ističe 26. 11. 2027). Debian 13, 2 vCPU, 6 GB RAM (zauzeto 1,8), disk 80 GB (zauzeto 4,4). SSH ključem kao `root` radi.
  - Na serveru je samo jedan Docker kontejner: Hostingerov `hvps-hermes-agent-microvm` u `/docker/hermes-agent-microvm-nt4i/`. Zauzima **port 80** (dashboard je iza prijave), a javno se otvara preko `upbeat-fern-964029.hostingersite.com` (Hostingerov proxy).
  - Nema Caddyja, nginxa ni firewalla na samom serveru. Otvoreni portovi: 22, 80 i 32768.
  - Na serveru je Vladanov **prilagođeni** Hermes. U kontejneru, van volumena, ima ručnih dodataka (`/root/.ssh` sa GitHub ključem, `hermes-gmail-finish.py`) i ručno pokrenutih procesa (tmux `claude remote-control`), koje restart kontejnera gasi.
  - **Urađeno 28. 11.:** rezervna kopija je u `/root/backup-2026-11-28` na serveru, a Caddy je pripremljen i provjeren u `/docker/caddy`, ali **nije pokrenut**. Koraci za prebacivanje i povratak su u `/docker/caddy/PREBACIVANJE.md`. Prebacivanje radimo kad sajt bude spreman za postavljanje (faza 4/5), u dogovoreno vrijeme. DNS za domen do tada ne diramo, da `vladandjurovic.me` ne bi otvarao Hermes prijavu.
  - ⚠️ **Za odluku (ostaje):** sajtu trebaju portovi 80 i 443. Predlog je da ih preuzme Caddy, a da Hermes ostane dostupan i preko hostingersite adrese i preko `hermes.vladandjurovic.me`. Rizik: Hostinger pri ažuriranju upravljane aplikacije može vratiti port 80 na Hermes.

## 2. Mejl na domenu
- [x] **Hostinger mail kupljen** uz domen: paket Starter Business Email (važi do 28. 11. 2028), 1 plaćeno mjesto. Plan dozvoljava do 1000 sandučića na domenu i 5 aliasa po sandučetu. Sanduče **`vladan@vladandjurovic.me`** je napravljeno 28. 11. 2026. MX, SPF, DKIM (`hostingermail-a/b/c`) i DMARC (`p=none`) su postavljeni (provjereno 29. 11.).
- [x] **`kontakt@vladandjurovic.me`** je napravljen 29. 11. 2026. kao alias za `vladan@` (pošta stiže u isto sanduče). Isti dan je dodat i engleski alias **`contact@vladandjurovic.me`**, a oba ostaju aktivna.
- VPS je po IP adresi u Holandiji (EU), mreža Hostinger Operations UAB.
- [ ] Provjeri da mejl stiže i odlazi (pošalji sebi probni mejl na Gmail i nazad).

## 3. Nalozi za sajt
| Nalog | Čemu služi | Šta treba uraditi |
|---|---|---|
| [ ] **Resend** | Mejl potvrde iz forme i chata | Nalog + dodavanje domena (DNS zapisi; dobijaš uputstvo) |
| [ ] **Supabase** | Upiti iz forme i chat u realnom vremenu | Novi projekat za sajt ili isti kao Hermes (odlučujemo u fazi 4) |
| [ ] **Telegram bot** | Obavještenja i odgovaranje iz Telegrama | Preko @BotFather; može i postojeći Hermes bot |
| [ ] **Cal.com** | Zakazivanje razgovora od 30 min | Nalog + događaj „Razgovor 30 min“ + povezan kalendar |
| [ ] **GitHub repo** | Javni kod sajta | Prazan javni repozitorij, npr. `vladandjurovic.me` |

**Ključeve i lozinke nikad ne šalji u chat.** Upisuju se samo u `.env` fajl na tvom računaru i na serveru.

## 4. Sadržaj i materijali
- [~] **Fotografije:** u `slike za sajt` je stiglo 14 stvarnih fotografija (portret na svijetloj pozadini, Kotor, ulice, putovanja) i jedan video (`IMG_1884.MOV`). Vjenčane i grupne fotografije ne idu na sajt zbog drugih ljudi na njima.
- [x] **Fotografija za radom (odluka 29. 11. 2026):** do daljeg ostaje sadašnja slika `dizajn/assets/kolaz-za-radom-privremeno.jpg`. Vladan šalje pravu kad odluči da je napravi, a tada se samo zamijeni.
- [x] **Potpis:** Vladan ga neće pisati rukom, nego ga pravi Claude (odluka 29. 11. 2026). Od šest stilova iz [potpis-skice.html](potpis-skice.html) izabran je **P2 Birthstone Bounce**. Finalni SVG fajlovi (puno ime i samo „Vladan“, svijetla, tamna i `currentColor` verzija) su u `potpis/` (pregled: `potpis/pregled.html`), a generator u `potpis/izvor/make_potpis.py`. Potpis je ubačen u dizajn početne (S.02 i S.08).
- [ ] **Screenshotovi ili kratki snimci ekrana:** Fitness sajt (link + snimci), Hermes dashboard i Telegram poruke. *(Stara Varoš je urađena 28. 11. 2026: snimci i dva kratka videa su napravljeni sa živog sajta, u `dizajn/assets/sv-*`. Fitness sajt je urađen isti dan, sa pregledne verzije redizajna, u `dizajn/assets/lk-*`.)*
- [ ] **Linkovi:** ~~LinkedIn profil~~ (stigao 29. 11. 2026, privremen), Fitness sajt.
- [ ] **Kratka priča o Staroj Varoši:** kako je nastala i šta je investitor tražio (5 minuta razgovora sa Claudeom).

## 5. Cjenovnik (radimo zajedno)
- [ ] Okviri cijena za pet usluga i za mjesečno održavanje. Ne ide na sajt: služi za ponude i za Hermes agenta u chatu.

## 6. Logo (faza 1, paralelno)
- [x] Logo je izabran: **G0** (samo ime i prezime, Mona Sans). Fajlovi su u `logo/`.

---

## Napomena o generisanim radnim slikama
Slike u `slike za sajt - radne` (5 kom.) su generisane AI-jem. Šta primjećujem:
- **Rezolucija je niska** (1536×1024 i manje), pa nisu za velike prikaze preko cijelog ekrana.
- **Raspoloženje je tamno i noćno** („haker u mraku“), a sajt je topao i svijetao (paleta A).
- **Rizik za povjerenje:** brend obećava *„Pokazujem, ne obećavam“*. Ako klijent prepozna da je fotografija generisana (ekrani sa nečitljivim kodom, ruke, svjetlo), to direktno udara u tu poruku.

**Predlog:** generisane slike koristimo kao **privremene** u fazi dizajna, a prije lansiranja ih mijenjamo stvarnim. Fotografija telefonom za tvojim pravim stolom, pri dnevnom svjetlu i sa Hermesom ili kodom na ekranu, sasvim je dovoljna. Odluka je tvoja.
