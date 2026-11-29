# Dizajn sistem · vladandjurovic.me

Faza 3, nacrt 1 (28. 11. 2026). Ovo su tokeni koji idu u Tailwind konfiguraciju u fazi 4. Vizuelni pregled je u [pocetna.html](pocetna.html).

## Boje (paleta A)
| Token | Vrijednost | Upotreba |
|---|---|---|
| `paper` | `#F3F1EB` | glavna pozadina |
| `paper-2` | `#EAE7DE` | kartice i polja na svijetloj pozadini |
| `ink` | `#141414` | tekst, primarno dugme |
| `ink-2` | `#3B3A36` | sekundarni tekst |
| `muted` | `#6B6860` | oznake i sitan tekst (kontrast na papiru ≈ 5:1) |
| `line` | `rgba(20,20,20,.10)` | linije, okviri, mreža (mreža na 5 %) |
| `lime` | `#C6F432` | akcent: marker, CTA u headeru, čvorovi, status |
| `dark` | `#171A12` | tamne sekcije (S.04, S.07), meni, footer na tamnom |
| `dark-2` | `#22261C` | kartice na tamnom |
| `on-dark` | `#F3F1EB` | tekst na tamnom |
| `on-dark-muted` | `#A3A698` | sekundarni tekst na tamnom |

### Tamna tema (`data-theme="dark"`)
Prekidač je u headeru, a izbor se pamti. Pri prvoj posjeti tema prati podešavanje uređaja (`prefers-color-scheme`).
| Token | Svijetla | Tamna |
|---|---|---|
| `paper` | `#F3F1EB` | `#101209` |
| `paper-2` | `#EAE7DE` | `#1A1D15` |
| `surface` (kartice, polja) | `#FFFFFF` | `#181B12` |
| `ink` | `#141414` | `#F3F1EB` |
| `ink-2` | `#3B3A36` | `#C9C8BE` |
| `muted` | `#6B6860` | `#9A9C90` |
| `dark` (posebne sekcije) | `#171A12` | `#1C2016` |
| `lime` | `#C6F432` | `#C6F432` |

Tekst na limeti je uvijek `#141414`, u obje teme. Logo se mijenja automatski (svijetla i tamna SVG verzija). U tamnoj temi portret u heroju dobija blagi obris i limeta reflektor iza figure, da se crna košulja ne izgubi.

**Pravilo:** limeta nikad nije boja teksta na svijetloj pozadini. Tamo služi samo kao podloga (marker, dugme sa tamnim tekstom). Na tamnoj pozadini može biti i boja teksta.

## Tipografija
| Uloga | Font | Desktop → telefon | Ostalo |
|---|---|---|---|
| Hero (H1) | Mona Sans 850, širina 110 % | 96 → 44 px | prored 1.0, razmak −0.035em |
| Naslov sekcije (H2) | Mona Sans 800, širina 105 % | 64 → 34 px | prored 1.04, razmak −0.03em |
| Podnaslov (H3) | Mona Sans 700 | 24 → 20 px | |
| Tekst | Mona Sans 450 | 18 → 16 px | prored 1.55 |
| Akcent riječi | Instrument Serif italic 400 | prati naslov | |
| Oznake | JetBrains Mono 500 | 12 px | velika slova, razmak 0.08em |

**Promjena u odnosu na plan:** umjesto Inter Tight se za naslove i tekst koristi **Mona Sans**, isti font kao u logou, pa je cijeli sajt u jednoj porodici. Ako se pokaže lošije, Inter Tight se vraća za tekst.

## Razmaci i oblik
- Mreža: 12 kolona, sadržaj najviše 1440 px, margine 40 / 24 / 16 px
- Razmak između sekcija: 140 px (desktop), 88 px (telefon)
- Zaobljenja: kartice 16 px, polja 10 px, dugmad 999 px (pilule)
- Linije 1 px, bez sjenki osim na plutajućim elementima (chat, meni)

## Komponente
- **Dugme primarno:** `ink` pozadina i `paper` tekst. Na hover prelazi u `lime` pozadinu sa `ink` tekstom (180 ms, ease-out).
- **Dugme sekundarno:** obrub 1 px `ink`, pozadina providna.
- **CTA u headeru:** `lime` pozadina, `ink` tekst.
- **Oznaka sekcije:** `S.0X · NAZIV`, JetBrains Mono, `muted`.
- **Marker:** `lime` traka iza riječi, sa jednakim razmakom gore i dolje.
- **Kartica:** `paper-2` ili obrub `line`, zaobljenje 16 px.
- **Status tačka:** `lime` sa blagim pulsiranjem (gasi se kad je uključeno „smanji pokrete“).

## Pokret (29. 11. 2026)
Detalji su u [plan-animacija.md](plan-animacija.md).
- Krivulje: `--ease-out` `cubic-bezier(0.23, 1, 0.32, 1)` (zadano za ulaske), `--ease-in-out` `cubic-bezier(0.77, 0, 0.175, 1)` (pokret preko ekrana), `--ease-drawer` `cubic-bezier(0.32, 0.72, 0, 1)` (chat na telefonu), `ease` za hover, `linear` za skrol. `ease-in` se ne koristi.
- Trajanja: pritisak 120 ms, hover 180 ms, UI 240 ms, zatvaranje panela 450 ms, otvaranje menija 600 ms, ulazak pri skrolu 800 ms, uvod heroja 1100 ms.
- Razmak u grupi: 40 / 60 / 120 ms.
- Animiraju se samo `transform`, `opacity` i `clip-path`.
