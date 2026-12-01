// Brisanje upita i chata iz baze preko Telegrama. Uvijek u dva koraka: „Obriši“, pa „Da, obriši trajno“.
// Briše se samo iz baze sajta; kopije u Google tabeli, Telegramu, mejlu i Cal.com-u ostaju.
import * as db from "@/lib/chat/db";

export type DeleteKind = "u" | "c"; // upit ili chat
export type DeleteStep = "b" | "bd" | "bn"; // pitaj, potvrđeno, otkazano

type Button = { text: string; callback_data: string };

export const deleteButton = (kind: DeleteKind, id: number | string): Button => ({
  text: kind === "u" ? "🗑 Obriši upit" : "🗑 Obriši chat",
  callback_data: `${kind}:b:${id}`,
});

export const confirmButtons = (kind: DeleteKind, id: number | string): Button[][] => [
  [{ text: "⚠️ Da, obriši trajno", callback_data: `${kind}:bd:${id}` }],
  [{ text: "Otkaži", callback_data: `${kind}:bn:${id}` }],
];

export function parseDelete(value: string): { kind: DeleteKind; step: DeleteStep; id: string } | null {
  const match = /^(?:(u):(b|bd|bn):(\d{1,15})|(c):(b|bd|bn):([0-9a-f-]{36}))$/.exec(value);
  if (!match) return null;
  const [kind, step, id] = match[1] ? match.slice(1, 4) : match.slice(4, 7);
  return { kind: kind as DeleteKind, step: step as DeleteStep, id };
}

/** true ako je upit obrisan sada; false ako ga već nema. */
export async function deleteInquiry(id: number): Promise<boolean> {
  return (await db.rest<{ id: number }[]>("DELETE", `upiti?id=eq.${id}&select=id`, undefined, "return=representation")).length > 0;
}
