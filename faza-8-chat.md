# Faza 8 · Live chat i agent „webchat“

> **Istorijski dokument.** Poslije 1. 12. 2026. promijenjeni su preuzimanje, zatvaranje, rokovi i prikupljanje mejla (chat ga više ne traži). Važe pravila u [CLAUDE.md](CLAUDE.md).

> **Izmjena 1. 12. 2026:** Hermes sada **odgovara odmah**. Ti dobijaš obavještenje i preuzimaš kad dodirneš „Otvori chat i preuzmi“ ili pošalješ poruku (Reply, `/ja`, stranica `/odgovor`, dashboard). Posjetilac tada vidi „Vladan je tu i preuzima razgovor.“ Dok ti vodiš, Hermes se vraća samo ako posjetilac čeka 2 minuta, a ti ćutiš 10 minuta. Ono niže što pominje čekanje od 2 minuta prije prvog Hermesovog odgovora više ne važi.

Napravljeno i objavljeno na probnoj adresi 30. 11. 2026. **Faza je zatvorena 30. 11. 2026.** tvojim testom („Sve radi kako treba“). Spisak testa ostaje za provjeru poslije većih izmjena. Otvoreno je samo ono pod „Prije javnog lansiranja“.

## Tvoj test (glumiš klijenta)

Na https://proba.vladandjurovic.me otvori chat (dolje desno), najbolje sa telefona ili u anonimnom prozoru.

- [ ] **Ti odgovaraš:** pošalji poruku. Na Telegramu na poruku bota uradi **Reply** i napiši odgovor. Treba da se pojavi u chatu za nekoliko sekundi.
- [ ] **Hermes preuzima:** u novom anonimnom prozoru pošalji poruku i ne odgovaraj. Poslije 2 minuta odgovara Hermes.
- [ ] **Predaja:** pitaj za popust ili rok. Hermes to ne daje, nego nudi polje za mejl i zakazivanje, a tebi stiže „HERMES TREBA TEBE“.
- [ ] **Uključivanje:** dok razgovor vodi Hermes, odgovori sa Reply na Telegramu. Hermes tada ćuti.
- [ ] **Dashboard:** u Hermes dashboardu otvori tab **Chat sa sajta**. Provjeri listu, odgovor, „Vrati Hermesu“, „Zatvori“ i „Obriši“.
- [ ] Probaj da ga prevariš ili da izvučeš nešto što ne smije da kaže.

Komande na Telegramu: `/ja` preuzimam (`/ja tekst` preuzimam i šaljem poruku), `/hermes` vraćam Hermesu, `/kraj` završavam (posjetilac vidi „Razgovor je završen“). Kao **Reply** važe za taj razgovor, a **bez Reply** za otvoren razgovor sa najnovijom porukom (do 24 sata unazad). Običan tekst bez Reply ne ide nikome. U potvrdi uvijek piše broj razgovora.

**Direktan link:** uz svaku Telegram poruku o razgovoru je dugme **Otvori chat**. Otvara taj razgovor na sajtu (`/odgovor`) i pišeš kao ti, bez prijave. Link važi 24 sata i samo za taj razgovor. **Ko ima link, može da čita i piše kao ti**, pa te poruke ne prosljeđuj. Brisanje se odatle ne može. Ako link procuri, svi linkovi se gase novim `CHAT_ADMIN_TOKEN`: na serveru obriši `.env.chat`, pokreni `sh chat-token.sh` i `docker compose up -d`, pa na računaru `sh server/hermes-dashboard/instaliraj.sh <adresa>`.

Razgovori #1 i #2 su moji probni (poruke sa oznakom TEST). Možeš ih obrisati u dashboardu.

## Prije javnog lansiranja

- [ ] **Pregledaj bazu znanja i granice:** [server/hermes-webchat/SOUL.md](server/hermes-webchat/SOUL.md). Poslije izmjene: `sh server/hermes-webchat/postavi.sh`.
- [ ] **Uslovi OpenAI:** nije potvrđeno da lična ChatGPT/Codex pretplata smije da odgovara posjetiocima javnog sajta. Ako ne smije, nalog može biti ograničen, a sa njim i ostali agenti. Rješenje je da se profil `webchat` prebaci na API ključ.
- [ ] **ChatGPT → Settings → Data controls:** provjeri da li se razgovori koriste za treniranje modela i isključi ako ne želiš. U /privatnost je na tom mjestu oznaka „provjeriti“.
- [ ] Pri prelasku na glavni domen: u `server/docker-compose.yml` promijeni `SITE_URL`; `sh telegram-webhook.sh https://vladandjurovic.me` (na serveru) i `sh server/hermes-dashboard/instaliraj.sh https://vladandjurovic.me` (na računaru).

## Kako radi

> **1. 12. 2026:** agent više ne radi preko Codex prijave, nego preko OpenAI API-ja (`gpt-6-luna`), i dodata je zaštita od spama (`sajt/lib/chat/limits.ts`, ograničenje veličine u Caddyju).

```
posjetilac ─► sajt /api/chat ─► Supabase (chat_* tabele, zatvorene za javne ključeve)
                   │  └─► Telegram bot sajta ◄── tvoj Reply (/api/telegram, potpisan tajnom)
                   │      Hermes dashboard, tab „Chat sa sajta“ ─► /api/chat/admin (poseban token)
                   └─(poslije 2 min)─► Unix soket ─► posrednik „vladan-most“ ─► Hermes profil webchat (bez alata)
```

- **Agent:** deseti Hermes profil, `webchat`, model preko Codex prijave. Nema nijedan alat, memoriju ni MCP veze; ima svoj API ključ, koji ne otvara druge profile. Hermesova kopija razgovora briše se poslije 7 dana, a u bazi sajta poslije 12 mjeseci.
- **Posrednik** (`server/most`): jedini ima ključ profila. Prima samo tekst razgovora, zove samo taj profil, odbacuje odgovore koji liče na fajl, putanju ili ključ i ograničava broj poziva (60 na sat, 250 na dan).
- **Zašto posrednik:** API ključ profila otvara više od chata (npr. zakazane poslove), a Hermes umije da učita sliku sa diska ako je agent pomene.
- **Čuvar** (`server/most/cuvar.sh`, cron na serveru): ako Hostinger ponovo napravi Hermes kontejner, ponovo pravi posrednika; svake noći briše stare Hermes razgovore profila `webchat`.
- **Provjera agenta:** `ssh root@89.116.139.39 docker exec -i -u 10000 hermes-agent-microvm-nt4i-hermes-1 /opt/hermes/.venv/bin/python -P - < server/hermes-webchat/test_agent.py` (troši dio Codex limita). Pokrenuti poslije svake izmjene uputstava i svakog ažuriranja Hermesa.

## Šta je provjereno, a šta nije

**Provjereno 30. 11.:** testovi izolacije i ponašanja agenta; tekst koji mu se stvarno šalje (nula alata, bez ličnih podataka); preuzimanje poslije 2 minuta bez ijednog čitanja; dvije brze poruke; mejl u chatu; odgovor iz Telegrama i komande (**glumljeni sa servera**); admin API; zaštite ruta; chat na računaru i telefonu; `/hermes` sa 10 agenata.

**Nije provjereno:** čuvar poslije stvarnog ponovnog pravljenja Hermes kontejnera; noćno brisanje (samo probno pokretanje, nije imalo šta da obriše).

**Primijećeno:** jednom je u ugrađenom pregledu aplikacije stranica poslala desetine zahtjeva za `/privatnost`. Nije se ponovilo ni tamo ni u zasebnom Chromeu (2 zahtjeva, kao i obično). Provjeriti u fazi 11.

**Izmjene na serveru:** Hermes profil `webchat` (i kopija glavnog `config.yaml` prije toga), kontejner `vladan-most` i volumen `vladan_most_sock`, dva reda u cronu, `.env.chat` i `most/.env.most`, Telegram webhook, dodatak `webchat-inbox`, deseti agent u `pai/config.json` (kopija: `config.json.before-webchat`) i `pai/webchat_admin.json`. Restartovan je samo dashboard servis.
