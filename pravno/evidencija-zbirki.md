# Evidencija zbirki ličnih podataka (nacrt)

> **Nacrt koji je pripremio AI. Nije pravni savjet i niko ga nije pravno provjerio.** Ništa nije poslato Agenciji.

## Zašto postoji ovaj dokument

Zakon o zaštiti podataka o ličnosti (neslužbeni prečišćeni tekst, [PDF](https://www.cbcg.me/slike_i_fajlovi/fajlovi/fajlovi_brzi_linkovi/propisi/zakoni/ostali_zakoni/zakon_o_zastiti_podataka_o_licnosti_prec_tekst_77-24.pdf)) u članu 26 traži da rukovalac vodi evidenciju o zbirkama, a u **članu 27** da **prije uspostavljanja automatske zbirke** o tome obavijesti nadzorni organ (Agenciju). Rukovalac može biti i fizičko lice (član 4a). Upiti i chat razgovori sa sajta po svemu sudeći su takve zbirke. Za prekršaj iz člana 74 tačka 9 za fizičko lice propisana je kazna od 150 do 2.000 €.

**Prije lansiranja:** pravnik ili Agencija treba da potvrde da li obaveza važi za tebe, a obrazac se traži od Agencije (obrazac i način vođenja propisuje ministarstvo, član 26). Ispod su podaci po tačkama iz člana 26 stav 2, popunjeni prema onome što sajt danas radi.

Rukovalac (tačka 3): **Vladan Đurović**, fizičko lice, Nikšić, Crna Gora, `kontakt@vladandjurovic.me`. Adresa: ❓ upisati.

## Zbirka 1: Upiti sa sajta

| Tačka | Podatak |
|---|---|
| 1. Naziv | Upiti sa sajta vladandjurovic.me |
| 2. Pravni osnov | Saglasnost (oznaka u upitniku, član 10 stav 1) i radnje na zahtjev lica prije zaključivanja ugovora (član 10 stav 2 tačka 3). ❓ potvrditi |
| 4. Svrha | Odgovor na upit i slanje prijedloga |
| 5. Kategorije lica | Posjetioci sajta koji pošalju upit |
| 6. Vrste podataka | Ime, mejl, telefon (neobavezan), odgovori na pitanja iz upitnika, opis (slobodan tekst), jezik stranice, vrijeme slanja, status i rok za odgovor |
| 7. Rok čuvanja | 12 mjeseci od slanja. Upit klijenta (oznaka „sarađujemo“ u Telegramu) čuva se dok saradnja traje i još 12 mjeseci po njenom završetku. Baza: automatsko noćno brisanje. Mejl i Telegram: ručno (u mejlu 12 mjeseci od posljednjeg kontakta) |
| 8. Treće strane i obrađivači | Hostinger, Supabase, Resend, Google Workspace, Telegram |
| 9. Iznošenje iz Crne Gore | Holandija (server), Njemačka (baza), SAD (Resend); Google i Telegram i van EU |
| 10. Interna pravila i mjere | Vidi „Mjere zaštite“ |

## Zbirka 2: Live chat razgovori

| Tačka | Podatak |
|---|---|
| 1. Naziv | Razgovori iz chata na sajtu vladandjurovic.me |
| 2. Pravni osnov | Radnje na zahtjev lica prije zaključivanja ugovora (član 10 stav 2 tačka 3), odnosno zasnovan interes (tačka 5). ❓ potvrditi |
| 4. Svrha | Odgovaranje na pitanja posjetilaca (AI asistent i vlasnik) |
| 5. Kategorije lica | Posjetioci sajta koji pišu u chat |
| 6. Vrste podataka | Tekst poruka (i sve što posjetilac sam napiše u njima), stranica sa koje piše, jezik, vrijeme klika na zakazivanje u chatu, vremena poruka i slučajna oznaka razgovora (u bazi samo njen otisak) |
| 7. Rok čuvanja | Baza (automatski): 30 dana od posljednje poruke; 6 mjeseci ako je razgovor predat Vladanu, ako agent nije mogao da odgovori, ako je Vladan pisao, ako je posjetilac otvorio zakazivanje ili (stariji razgovori) ostavio mejl. Telegram: ručno, po istim rokovima. Pregledač posjetioca briše oznaku razgovora kad ga posjetilac završi ili poslije 24 sata bez poruke. Kopija kod AI agenta na serveru: 7 dana. Tehnički zapisi agenta mogu čuvati početke poruka i duže. OpenAI: po svojim pravilima, do 30 dana radi otkrivanja zloupotreba |
| 8. Treće strane i obrađivači | Hostinger, Supabase, OpenAI, Telegram |
| 9. Iznošenje iz Crne Gore | Holandija (server), Njemačka (baza), SAD i druge zemlje (OpenAI), Telegram i van EU |
| 10. Interna pravila i mjere | Vidi „Mjere zaštite“ |

## Zbirka 3: Evidencija kontakata (Google tabela)

| Tačka | Podatak |
|---|---|
| 1. Naziv | Evidencija kontakata (klijenti i mogući klijenti) |
| 2. Pravni osnov | Saglasnost: jedna obavezna oznaka u upitniku i na formi za zakazivanje, koja obuhvata čuvanje, odgovor i kasnije javljanje. ❓ potvrditi, vidi pitanja za pravnika |
| 4. Svrha | Praćenje saradnje i kasnije javljanje sa prijedlozima |
| 5. Kategorije lica | Lica koja pošalju upit ili zakažu razgovor |
| 6. Vrste podataka | Mejl, ime, telefon, firma ili djelatnost, odakle su se javili, status, šta ih je zanimalo ili šta je rađeno, termini i datumi kontakta, saglasnost, oznaka „ne javljati“, kratke poslovne bilješke |
| 7. Rok čuvanja | 5 godina od posljednjeg kontakta. Brisanje ručno (tabela boji istekle rokove) |
| 8. Treće strane i obrađivači | Google Workspace, Cal.com, Hostinger (sajt prosljeđuje podatke) |
| 9. Iznošenje iz Crne Gore | Google i Cal.com van EU |
| 10. Interna pravila i mjere | Tabela se ne dijeli linkom; pristup samo Vladan; sajt upisuje preko ključa koji je samo na serveru |

**Zakazivanje (Cal.com) i mejl sanduče:** i tu postoje lični podaci. ❓ Pitati da li se vode kao zasebne zbirke.

**Analitika (Umami):** radi bez kolačića i, prema opisu alata, ne čuva IP adrese. ❓ Pitati da li je uopšte zbirka ličnih podataka.

## Mjere zaštite (stanje 1. 12. 2026.)

- Saobraćaj je preko HTTPS-a.
- Tabele u bazi imaju uključen RLS i nemaju dozvole za javne ključeve; pristupa im samo server tajnim ključem.
- Ključevi su samo na serveru i nijesu u repozitorijumu koda.
- Ograničen je broj slanja i poruka po adresi; zahtjevi veći od 64 KB se odbijaju.
- Zapisi sajta ne sadrže sadržaj poruka ni lične podatke.
- AI agent chata nema nijedan alat i nema pristup mejlu, kalendaru ni fajlovima.
- Pristup podacima ima samo Vladan.
- SSH prijava na server je moguća samo ključem, a `fail2ban` blokira adresu poslije više neuspjelih pokušaja (1. 12. 2026.).
- ❓ Provjeriti dvostruku prijavu (2FA) na nalozima: Hostinger, Supabase, Resend, Google, Telegram, OpenAI, GitHub, Cal.com.

## Postupak po zahtjevu posjetioca (članovi 43 i 44)

1. Potvrdi da je to ta osoba (odgovor sa iste mejl adrese).
2. U roku od **15 dana** odgovori, odnosno ispravi ili obriši.
3. Kad ispraviš ili obrišeš, u roku od **8 dana** obavijesti to lice i treće strane kojima su podaci dati.
4. Gdje tražiti podatke: Supabase (`upiti`, `chat_razgovori`), mejl sanduče, Telegram, Cal.com, Resend (poslati mejlovi).

## Ručno brisanje (jednom mjesečno, bot šalje podsjetnik 1. u mjesecu)

- [ ] U mejlu obriši upite i prepiske starije od 12 mjeseci od posljednjeg kontakta (osim za saradnike).
- [ ] U Telegramu obriši obavještenja o chatu starija od 30 dana (o važnim razgovorima starija od 6 mjeseci) i o upitima starija od 12 mjeseci (osim za saradnike).
- [ ] U Google tabeli kontakata filtriraj „Brisati poslije“ (crveno) i obriši istekle redove, osim za saradnike. Ko je tražio da mu se ne javljaš: upiši „DA“ u „Ne javljati“.
- [ ] Provjeri oznake klijenata (`/klijenti` u Telegramu). Kad se saradnja završi, pritisni „Saradnja završena“; tada počinje rok od 12 mjeseci.
