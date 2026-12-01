# Evidencija kontakata (Google tabela)

Upiti sa sajta i pozivi zakazani na Cal.com-u upisuju se u Google tabelu na Vladanovom Workspace nalogu:
**jedan red po mejlu**. Kod za tabelu je u [Kod.gs](Kod.gs).

- Sajt upisuje: mejl, ime, telefon, odakle, termin i stanje poziva, kolonu „Sa sajta“, saglasnost i datume kontakta.
- Vladan vodi: Status, Firma / djelatnost, Šta smo radili, Sljedeći korak, Datum koraka, Ne javljati, Bilješke.
  Sajt ih ne mijenja (osim što novom redu da status „novi“). Kolone se smiju premještati, ali ne preimenovati.
- „Brisati poslije“ = posljednji kontakt + 5 godina; istekli rok je crven. **Briše se ručno.** Kad se desi kontakt van
  sajta, upisati datum u „Posljednji kontakt“.
- Novi red nastaje samo uz saglasnost (kvačica). Raniji upiti se **ne prenose**, jer je tada kvačica imala drugi tekst.

## Uključivanje (radi Vladan, jednom)

Ključevi se upisuju samo u `.env.sajt` **na serveru** (lokalnog fajla nema). **Ne slati ih u chat i ne stavljati u git.**

### 1. Tabela
1. Na Google nalogu domena sajta (`vladan@`) napraviti novu tabelu, npr. „Kontakti“. Ne dijeliti je linkom.
2. Proširenja → Apps Script. Obrisati šta tamo piše, zalijepiti cijeli `Kod.gs` i sačuvati.
3. Izabrati funkciju `postavi`, kliknuti Pokreni i odobriti pristup. U zapisniku se ispiše `KONTAKTI_KLJUC=...`.
4. Primijeni (Deploy) → Nova primjena → Web aplikacija. Izvršava: **ja**. Pristup: **svako** (bez ključa skripta
   ništa ne upisuje). Sačuvati adresu koja se završava na `/exec`.
5. Kad se `Kod.gs` kasnije promijeni: Primijeni → Upravljaj primjenama → uredi → **nova verzija** (adresa ostaje ista).

### 2. Ključevi na serveru
Poslije prve objave koja sadrži `server/kontakti-kljuc.sh`, u običnom terminalu:

    ssh -t root@89.116.139.39 sh /opt/vladan-sajt/server/kontakti-kljuc.sh

Skripta pita za adresu i ključ (ključ se ne vidi), provjeri da tabela odgovara, upiše ih, ponovo pokrene sajt i
ispiše tajnu za Cal.com.

### 3. Cal.com forma
U događaju „razgovor“ (pitanja za zakazivanje) dodati pitanje:
- vrsta: **Checkbox**, **obavezno**
- identifikator: **`saglasnost`** (tačno tako; bez njega se poziv ne upisuje u tabelu)
- tekst: „Slažem se da Vladan Đurović čuva moje podatke, odgovori mi i kasnije mi se javi sa svojim prijedlozima.
  Privatnost: https://vladandjurovic.me/privatnost · I agree that Vladan Đurović may keep my data, reply to me and
  contact me later with his proposals.“

Kad se promijeni ovaj tekst ili tekst kvačice u upitniku, mijenja se i `CONSENT_VERSION` (`sajt/lib/contacts/sheet.ts`).

### 4. Objava (uz Vladanovu potvrdu)
Redoslijed istog dana: tabela (korak 1) → `sh server/objavi.sh` → ključevi (korak 2) → kvačica u Cal.com-u (korak 3)
→ webhook (korak 5). Nova stranica o privatnosti pominje tabelu, pa se objavljuje tek kad je tabela napravljena.

### 5. Cal.com webhook
U događaju „razgovor“ → Webhooks → Novo (webhook samo za taj događaj):
- adresa: `https://vladandjurovic.me/api/cal`
- događaji: Booking created, Booking rescheduled, Booking cancelled
- Secret: vrijednost koju je ispisala skripta iz koraka 2
- šablon tijela ne mijenjati

### 6. Proba
1. Poslati probni upit sa sajta: red u tabeli i poruka u Telegramu bez upozorenja.
2. Zakazati probni poziv drugim mejlom, pa ga pomjeriti i otkazati: isti red se mijenja.
3. Obrisati probne redove (i probni upit i poziv na ostalim mjestima).

Nazivi menija u Google-u i Cal.com-u mogu se malo razlikovati. Uključeno i provjereno uživo 1. 12. 2026 (svi koraci).
