import { Table } from "@/components/pages/table";
import type { Block } from "@/components/pages/legal";
import { CALL_URL, CHAT_ENABLED, CONTACT, SITE_CHECK_ENABLED } from "@/lib/site";

/*
  Tekst politike privatnosti. NACRT: prije lansiranja ide na pravnu provjeru (pravno/pitanja-za-pravnika.md).
  Chat i zakazivanje se pominju tek kad zaista postoje na sajtu.
  Provjereno 1. 12. 2026. (izvori u faza-12-lansiranje.md): lokacije i prenos kod servisa, OpenAI API (bez
  treniranja, zapisi do 30 dana, dijeljenje podataka isključeno u nalogu) i rokovi iz čl. 43 i 44 Zakona.
  Kad se promijeni šta sajt prikuplja, koji servis koristi ili koliko čuva, mijenja se i ovaj tekst.
*/
const Mail = () => <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>;
const call = Boolean(CALL_URL);

export const page = {
  title: "Privatnost",
  description: "Koje podatke prikupljam na sajtu, zašto, ko ih još vidi i koliko dugo ih čuvam.",
  updated: "Nacrt od 1. 12. 2026.",
  sumLabel: "Ukratko",
  sum: "Čuvam ono što mi pošaljete ili upišete pri zakazivanju. Koristim to da vam odgovorim i da vam se kasnije javim sa svojim prijedlozima. Podatke ne prodajem niti ih dajem drugima radi reklama. Sajt ne koristi kolačiće za praćenje.",
  tocLabel: "Sadržaj",
};

export const blocks: Block[] = [
  { id: "ko", toc: "Ko je odgovoran", title: "Ko je odgovoran za podatke", body: <p><b>Vladan Đurović</b> (fizičko lice), Nikšić, Crna Gora · <Mail /></p> },
  {
    id: "podaci", toc: "Koje podatke prikupljam", title: "Koje podatke prikupljam i zašto",
    body: (
      <>
        <Table
          head={["Odakle", "Koji podaci", "Zašto"]}
          rows={[
            ["Upitnik", "ime, mejl, telefon (ako ga upišete), vaši odgovori i opis, jezik stranice i vrijeme slanja", "da vam odgovorim, pošaljem prijedlog i kasnije vam se javim sa svojim prijedlozima"],
            ...(CHAT_ENABLED ? [["Live chat", "poruke i sve što u njima napišete, stranica sa koje pišete, jezik i da li ste u chatu otvorili zakazivanje", "da odgovorim na pitanja, ja ili moj AI asistent"]] : []),
            ...(call ? [["Zakazivanje", "ime, mejl, telefon (ako ga upišete), ono što upišete u formu, izabrani termin i njegove izmjene", "da održimo razgovor, vodim evidenciju kontakata i kasnije vam se javim sa svojim prijedlozima"]] : []),
            ...(SITE_CHECK_ENABLED ? [["Provjera sajta", "adresa sajta, mejl i vrijeme zahtjeva; od IP adrese samo šifrovani otisak, radi ograničenja broja zahtjeva", "da napravim izvještaj, pošaljem ga na vaš mejl i javim vam se u vezi sa njim"]] : []),
            ["Analitika", "anonimni podaci: koja stranica, iz koje zemlje, koji uređaj", "da znam šta je korisno na sajtu, bez praćenja pojedinaca i bez kolačića"],
          ]}
        />
        <p>Da forma i chat ne bi služili za spam, server po IP adresi broji slanja, poruke i AI odgovore. Ti brojači su samo u memoriji servera, nestaju najkasnije kad se sajt ponovo pokrene, a adresa se ne upisuje u bazu.</p>
        <p>Drugih podataka ne prikupljam.</p>
      </>
    ),
  },
  {
    id: "osnov", toc: "Pravni osnov", title: "Pravni osnov i da li morate dati podatke",
    body: (
      <>
        <ul>
          <li><b>{call ? "Upitnik i zakazivanje" : "Upitnik"}:</b> vaša saglasnost, koju dajete označavanjem polja, i radnje koje na vaš zahtjev preduzimam prije mogućeg ugovora. Saglasnost obuhvata čuvanje podataka, odgovor i kasnije javljanje. Možete je povući kad god želite.</li>
          {CHAT_ENABLED && <li><b>Chat:</b> da bih na vaš zahtjev odgovorio na pitanja prije mogućeg ugovora.</li>}
          <li><b>Zaštita od spama i anonimna analitika:</b> moj opravdani interes da sajt bude bezbjedan i da znam šta je na njemu korisno.</li>
        </ul>
        <p>Davanje podataka je dobrovoljno. Bez imena, mejla i saglasnosti upit ne mogu primiti preko upitnika{call ? ", a ni termin preko forme za zakazivanje" : ""}. Telefon i opis ne morate upisati. Ako ne želite da vam se kasnije javljam, pišite mi i neću.{CHAT_ENABLED ? " Za chat ne morate ostaviti ni ime ni mejl." : ""}</p>
      </>
    ),
  },
  ...(CHAT_ENABLED ? [{
    id: "ai", toc: "AI asistent u chatu", title: "AI asistent u chatu",
    body: (
      <>
        <div className="ai-box"><p>Na chat odmah odgovara <b>Hermes, moj AI asistent</b>, a ja mogu da preuzmem razgovor. To piše i na početku svakog razgovora.</p></div>
        <p>Dok on odgovara, tekst razgovora ide preko mog servera do OpenAI API-ja, da bi se sastavio odgovor. OpenAI podatke poslate preko API-ja ne koristi za treniranje modela bez mog odobrenja, a dijeljenje podataka za treniranje u mom nalogu je isključeno. Radi otkrivanja zloupotreba te zapise čuva do 30 dana, osim ako zakon traži duže.</p>
        <p>Taj agent nema nijedan alat: ne vidi mejl, kalendar ni fajlove. Sačuvanu kopiju razgovora na mom serveru briše poslije 7 dana. U njegovim tehničkim zapisima na istom serveru počeci poruka mogu ostati i duže.</p>
        <p>Hermes ne donosi odluke umjesto mene: kad pitanje traži moj odgovor, on mi preda razgovor. Ne upisujte u chat osjetljive podatke, npr. lozinke, brojeve kartica ili zdravstvene podatke. Ako ste mlađi od 18 godina, chat koristite samo uz saglasnost roditelja ili staratelja.</p>
      </>
    ),
  }] : []),
  {
    id: "evidencija", toc: "Evidencija kontakata", title: "Evidencija kontakata i kasnije javljanje",
    body: (
      <>
        <p>Kontakte iz upitnika{call ? " i zakazivanja" : ""} upisujem u svoju tabelu (Google tabela): mejl, ime, telefon, firmu ili djelatnost, odakle ste mi se javili, šta vas je zanimalo ili šta smo radili, status saradnje, termine i datume kontakta i kratke poslovne bilješke.</p>
        <p>Koristim je da pratim saradnju i da vam se kasnije javim sa svojim prijedlozima. Kad god želite, možete mi na <Mail /> pisati da vam se više ne javljam ili da vas obrišem.</p>
      </>
    ),
  },
  {
    id: "obradjivaci", toc: "Ko još vidi podatke", title: "Ko još vidi podatke (obrađivači)",
    body: (
      <>
        <Table
          head={["Servis", "Za šta", "Gdje"]}
          rows={[
            ["Hostinger", "server sajta", "EU (Holandija)"],
            ["Google Workspace", "mejl sanduče (kopija svakog upita i poruke koje mi pošaljete ili odgovorite na potvrdu), tabela sa evidencijom kontakata, kalendar i Google Meet za zakazane razgovore", "i van EU, tamo gdje Google i njegovi podizvođači imaju kapacitete, uz ugovorne mjere zaštite"],
            ["Supabase", "baza u koju se upisuju upiti i chat razgovori", "EU (Njemačka)"],
            ["Resend", "slanje mejl potvrde i kopije upita meni", "SAD (okvir EU–SAD za privatnost podataka i standardne ugovorne klauzule)"],
            ["Telegram", "obavještenje meni o novim upitima, zakazanim pozivima i porukama u chatu, sa njihovim sadržajem; odatle i odgovaram", "kompanija van EU; podaci se mogu obrađivati van EU"],
            ...(CHAT_ENABLED ? [["OpenAI", "AI odgovori u chatu", "SAD i druge zemlje van EU, uz ugovor o obradi podataka sa standardnim ugovornim klauzulama"]] : []),
            ...(call ? [["Cal.com", "zakazivanje razgovora i slanje podataka o terminu mom sajtu", "SAD (okvir EU–SAD za privatnost podataka i standardne ugovorne klauzule)"]] : []),
            ["Umami", "anonimna analitika, na mom serveru", "isto kao server"],
          ]}
        />
        <p>Svaki od ovih servisa podatke koristi samo da bi obavio svoj dio posla.</p>
      </>
    ),
  },
  {
    id: "klijenti", toc: "Podaci klijenata", title: "Podaci klijenata (izvještaji i predlozi)",
    body: (
      <>
        <p>Ova stranica se odnosi na posjetioce sajta. Ako za vas pratim analitiku sajta ili Instagram profila i šaljem izvještaje, sistem vašu statistiku <b>samo čita</b>: ništa ne objavljuje i ništa ne mijenja. Pristup možete ukinuti kad god želite.</p>
        <p>Šta se tačno obrađuje, gdje i koliko dugo se čuva piše u ugovoru o obradi podataka koji potpisujemo prije početka saradnje.</p>
      </>
    ),
  },
  {
    id: "rok", toc: "Koliko dugo čuvam", title: "Koliko dugo čuvam podatke",
    body: (
      <>
        <ul>
          {CHAT_ENABLED && <li><b>Chat razgovori:</b> <b>30 dana</b> od posljednje poruke. <b>6 mjeseci</b> ako je razgovor predat meni, ako AI asistent nije mogao da odgovori, ako sam vam pisao, ako ste u njemu otvorili zakazivanje ili ranije ostavili mejl.</li>}
          <li><b>Upiti u bazi sajta:</b> <b>12 mjeseci</b> od slanja. Ako počnemo da sarađujemo, upit čuvam dok saradnja traje i još <b>12 mjeseci</b> po njenom završetku.</li>
          <li><b>Evidencija kontakata (tabela):</b> <b>5 godina</b> od posljednjeg kontakta. Iz nje brišem ručno.</li>
        </ul>
        <p>Iz baze sajta chat i upiti se brišu automatski, a kopije u mom mejlu i Telegram obavještenja brišem ručno, jednom mjesečno. U mejlu se rok za upite računa od našeg posljednjeg kontakta. Ono što zakon nalaže da se čuva duže (npr. računi) čuvam koliko zakon traži.</p>
      </>
    ),
  },
  {
    id: "prava", toc: "Vaša prava", title: "Vaša prava",
    body: (
      <>
        <p>Možete u svakom trenutku tražiti:</p>
        <ul><li>da vidite koje podatke o vama imam,</li><li>da ih ispravim,</li><li>da ih obrišem,</li><li>da ih više ne koristim.</li></ul>
        <p>Dovoljno je da pišete na <Mail />. Mogu vas zamoliti da potvrdite da ste to vi, a odgovaram najkasnije u roku od 15 dana. Ako mislite da su vaši podaci obrađeni pogrešno, možete se obratiti i Agenciji za zaštitu ličnih podataka i slobodan pristup informacijama, Bulevar revolucije 11, Podgorica, <a href="mailto:azlp@azlp.me">azlp@azlp.me</a>, <a href="https://www.azlp.me" target="_blank" rel="noopener noreferrer">azlp.me</a>.</p>
      </>
    ),
  },
  {
    id: "kolacici", toc: "Kolačići", title: "Kolačići",
    body: (
      <>
        <p>Sajt <b>ne postavlja kolačiće</b>, zato nema ni bannera za kolačiće. Analitika (Umami) radi bez kolačića. Stranica za zakazivanje (Cal.com) je zaseban sajt sa svojim pravilima.</p>
        <p>U vašem pregledaču sajt pamti izbor svijetle ili tamne teme, a ako pišete u chat, i slučajnu oznaku razgovora, da ga vidite i kad se vratite. Tu oznaku pregledač briše kad sami završite razgovor, ili pri prvoj sljedećoj provjeri ako 24 sata nije bilo nove poruke. Poslije slanja upita kratko pamti i podatke za stranicu zahvalnice, koji nestaju kad zatvorite karticu.</p>
      </>
    ),
  },
  { id: "promjene", toc: "Promjene", title: "Promjene", body: <p>Ako se ova pravila promijene, nova verzija i datum biće objavljeni na ovoj stranici.</p> },
];
