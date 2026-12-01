// Evidencija kontakata u Google tabeli (server/klijenti-tabela). Sajt šalje podatke Apps Script adresi te tabele.
// Dok KONTAKTI_URL i KONTAKTI_KLJUC nijesu upisani, ništa se ne šalje. U log ne ulaze lični podaci.

export type Contact = {
  mejl: string;
  ime?: string;
  telefon?: string;
  odakle: "upitnik" | "zakazivanje";
  /** Kratak zapis za kolonu „Sa sajta“. */
  opis?: string;
  poziv?: "zakazan" | "pomjeren" | "otkazan";
  termin?: string;
  /** Prazno kad uz podatke nema saglasnosti: tada se samo dopunjava postojeći red. */
  saglasnost?: string;
};

/** Verzija teksta uz kvačicu (messages: Home.contact.fields.consent i forma u Cal.com-u). */
export const CONSENT_VERSION = "čuvanje, odgovor i kasnije javljanje (tekst od 1. 12. 2026.)";

export const sheetReady = () => Boolean(process.env.KONTAKTI_URL && process.env.KONTAKTI_KLJUC);

/** Šta je tabela uradila; null kad nije uspjelo. */
export async function saveContact(contact: Contact): Promise<"novi" | "dopunjen" | "preskoceno" | null> {
  const { KONTAKTI_URL: url, KONTAKTI_KLJUC: key } = process.env;
  if (!url || !key) return null;
  try {
    // Apps Script odgovara preusmjerenjem, koje fetch sam prati. Status je 200 i kad upis ne uspije.
    const res = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...contact, kljuc: key }),
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    const data = await res.json();
    if (data?.ok) return data.ishod;
    console.error(`[kontakti] tabela: ${res.status} ${data?.greska ?? ""}`);
  } catch (e) {
    console.error(`[kontakti] tabela: ${e instanceof Error ? e.name : "greška"}`);
  }
  return null;
}
