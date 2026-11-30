import { Table } from "@/components/pages/table";
import type { Block } from "@/components/pages/legal";
import { CALL_URL, CHAT_ENABLED, CONTACT } from "@/lib/site";

/*
  Tekst politike privatnosti (tekstovi/privatnost.md). NACRT: prije lansiranja ide na pravnu provjeru,
  a oznake <Todo> moraju nestati. Chat i zakazivanje se pominju tek kad zaista postoje na sajtu.
*/
const Todo = ({ children }: { children: string }) => <span className="todo">{children}</span>;
const Mail = () => <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>;
const call = Boolean(CALL_URL);

export const page = {
  title: "Privatnost",
  description: "Koje podatke prikupljam na sajtu, zašto, ko ih još vidi i koliko dugo ih čuvam.",
  updated: "Nacrt od 30. 11. 2026.",
  sumLabel: "Ukratko",
  sum: "Čuvam samo ono što mi pošaljete, koristim to samo da vam odgovorim i ne prodajem niti dijelim vaše podatke radi reklama. Sajt ne koristi kolačiće za praćenje.",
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
            ["Upitnik", "ime, mejl, telefon (ako ga upišete), vaši odgovori i opis, jezik stranice i vrijeme slanja", "da vam odgovorim i pošaljem prijedlog"],
            ...(CHAT_ENABLED ? [["Live chat", "poruke, mejl ako ga ostavite, stranica sa koje pišete i jezik", "da odgovorim na pitanja, ja ili moj AI asistent"]] : []),
            ...(call ? [["Zakazivanje", "ime, mejl, izabrani termin", "da održimo dogovoreni razgovor"]] : []),
            ["Analitika", "anonimni podaci: koja stranica, iz koje zemlje, koji uređaj", "da znam šta je korisno na sajtu, bez praćenja pojedinaca i bez kolačića"],
          ]}
        />
        <p>Da forma ne bi služila za spam, server kratko broji slanja po IP adresi. Taj brojač je samo u memoriji servera i adresa se ne upisuje u bazu.</p>
        <p>Drugih podataka ne prikupljam.</p>
      </>
    ),
  },
  ...(CHAT_ENABLED ? [{
    id: "ai", toc: "AI asistent u chatu", title: "AI asistent u chatu",
    body: (
      <>
        <div className="ai-box"><p>Na chat odmah odgovara <b>Hermes, moj AI asistent</b>, a ja mogu da preuzmem razgovor. To piše i na početku svakog razgovora.</p></div>
        <p>Dok on odgovara, razgovor ide kroz moj sistem Hermes na mom serveru do AI modela kompanije OpenAI, da bi se sastavio odgovor.<Todo>uslovi OpenAI i podešavanje za treniranje modela</Todo> Taj agent nema nijedan alat: ne vidi mejl, kalendar ni fajlove. Njegova kopija razgovora na serveru briše se poslije 7 dana.</p>
        <p>Hermes ne donosi odluke umjesto mene: kad pitanje traži moj odgovor, on mi preda razgovor. Ne upisujte u chat osjetljive podatke, npr. lozinke, brojeve kartica ili zdravstvene podatke.</p>
      </>
    ),
  }] : []),
  {
    id: "obradjivaci", toc: "Ko još vidi podatke", title: "Ko još vidi podatke (obrađivači)",
    body: (
      <>
        <Table
          head={["Servis", "Za šta", "Gdje"]}
          rows={[
            ["Hostinger", "server sajta", <>EU<Todo>provjeriti</Todo></>],
            ["Google Workspace", "mejl sanduče (poruke koje mi pošaljete ili odgovorite na potvrdu), kalendar i Google Meet za zakazane razgovore", <Todo key="g">provjeriti</Todo>],
            ["Supabase", "baza u koju se upisuju upiti", "EU"],
            ["Resend", "slanje mejl potvrde", <Todo key="r">provjeriti</Todo>],
            ["Telegram", "obavještenje meni o novim upitima i porukama u chatu, sa njihovim sadržajem; odatle i odgovaram", "van EU"],
            ...(CHAT_ENABLED ? [["OpenAI", "AI odgovori u chatu", <>SAD<Todo>provjeriti</Todo></>]] : []),
            ...(call ? [["Cal.com", "zakazivanje razgovora", <>SAD (okvir EU–SAD za prenos podataka)<Todo>provjeriti</Todo></>]] : []),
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
        <p>Šta se tačno obrađuje, gdje i koliko dugo se čuva piše u ugovoru o obradi podataka koji potpisujemo prije početka saradnje.<Todo>šablon ugovora</Todo></p>
      </>
    ),
  },
  { id: "rok", toc: "Koliko dugo čuvam", title: "Koliko dugo čuvam podatke", body: <p>{CHAT_ENABLED ? "Upite i chat razgovore" : "Upite"} čuvam <b>12 mjeseci</b> od posljednjeg kontakta, a zatim ih brišem. Ako postanemo saradnici, podaci se čuvaju onoliko koliko je potrebno za saradnju i zakonske obaveze (npr. računi).</p> },
  {
    id: "prava", toc: "Vaša prava", title: "Vaša prava",
    body: (
      <>
        <p>Možete u svakom trenutku tražiti:</p>
        <ul><li>da vidite koje podatke o vama imam,</li><li>da ih ispravim,</li><li>da ih obrišem,</li><li>da ih više ne koristim.</li></ul>
        <p>Dovoljno je da pišete na <Mail />, a odgovaram u roku od 30 dana.<Todo>zakonski rok</Todo> Ako mislite da su vaši podaci obrađeni pogrešno, možete se obratiti i nadležnom organu za zaštitu podataka o ličnosti u Crnoj Gori.<Todo>naziv i kontakt</Todo></p>
      </>
    ),
  },
  {
    id: "kolacici", toc: "Kolačići", title: "Kolačići",
    body: (
      <>
        <p>Sajt <b>ne koristi kolačiće za praćenje ni reklame</b>, zato nema ni bannera za kolačiće. Analitika (Umami) radi bez kolačića.</p>
        <p>U vašem pregledaču sajt pamti izbor svijetle ili tamne teme, a ako pišete u chat, i slučajnu oznaku razgovora, da ga vidite i kad se vratite. Poslije slanja upita kratko pamti i podatke za stranicu zahvalnice, koji nestaju kad zatvorite karticu.</p>
      </>
    ),
  },
  { id: "promjene", toc: "Promjene", title: "Promjene", body: <p>Ako se ova pravila promijene, nova verzija i datum biće objavljeni na ovoj stranici.</p> },
];
