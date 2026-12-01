#!/usr/bin/env python
"""Priprema koda za lansiranje na vladandjurovic.me (faza-12-lansiranje.md, „Dan lansiranja“).

  python server/lansiranje.py              samo pokaže šta bi se promijenilo
  python server/lansiranje.py --primijeni  upiše izmjene u fajlove

Mijenja SAMO fajlove na računaru. Ne commituje, ne objavljuje i ne dira DNS, Caddy na serveru ni Telegram.
Pokreće se tek kad Vladan kaže „da“ za lansiranje.
"""
import difflib
import io
import os
import sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")

EDITS = {
    "sajt/lib/site.ts": [
        ('domains: "vladandjurovic.me,www.vladandjurovic.me,proba.vladandjurovic.me", // proba se izbacuje pri lansiranju',
         'domains: "vladandjurovic.me,www.vladandjurovic.me",'),
    ],
    "server/docker-compose.yml": [
        ("      # Adresa za dugme „Otvori chat“ u Telegramu. Pri lansiranju: https://vladandjurovic.me\n"
         "      SITE_URL: https://proba.vladandjurovic.me\n",
         "      # Adresa za dugme „Otvori chat“ u Telegramu.\n"
         "      SITE_URL: https://vladandjurovic.me\n"),
    ],
    # Otključavaju se samo glavni domen i www. Blok za hermes.vladandjurovic.me namjerno ostaje zatvoren:
    # to bi dashboard izložilo na novoj adresi, a o tome se odlučuje posebno.
    "server/caddy/Caddyfile": [
        ("# Lansiranje: otkomentarisati tek kad Caddy radi na portu 80, pa onda usmjeriti DNS (pravilo iz CLAUDE.md).\n"
         "#\n"
         "# vladandjurovic.me {\n# \timport sajt\n# }\n#\n"
         "# www.vladandjurovic.me {\n# \tredir https://vladandjurovic.me{uri} permanent\n# }\n#\n",
         "# Glavni domen.\n"
         "vladandjurovic.me {\n\timport sajt\n}\n\n"
         "www.vladandjurovic.me {\n\tredir https://vladandjurovic.me{uri} permanent\n}\n\n"
         "# Hermes na sopstvenoj adresi: za sada isključeno.\n"),
    ],
}


def main() -> int:
    apply = "--primijeni" in sys.argv[1:]
    planned, errors = [], []
    for path, pairs in EDITS.items():
        full = os.path.join(ROOT, path)
        with io.open(full, encoding="utf-8", newline="") as f:
            raw = f.read()
        crlf = "\r\n" in raw
        old_text = raw.replace("\r\n", "\n")
        text = old_text
        for old, new in pairs:
            if text.count(old) == 1:
                text = text.replace(old, new)
            elif new not in text:
                errors.append(f"{path}: ne nalazim očekivani dio, fajl se promijenio")
        if text != old_text:
            planned.append((path, full, old_text, text, crlf))
    if errors:
        print("\n".join(errors))
        return 1
    if not planned:
        print("Sve je već pripremljeno za lansiranje; nema izmjena.")
        return 0
    for path, full, old_text, text, crlf in planned:
        sys.stdout.writelines(difflib.unified_diff(old_text.splitlines(True), text.splitlines(True), path, path, n=2))
        if apply:
            with io.open(full, "w", encoding="utf-8", newline="") as f:
                f.write(text.replace("\n", "\r\n") if crlf else text)
    print("\nUpisano. Pregledaj `git diff` prije commita." if apply else "\nNišta nije upisano (dodaj --primijeni).")
    return 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main())
