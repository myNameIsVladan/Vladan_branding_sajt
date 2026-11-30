import type { Messages } from "next-intl";

/*
  Klijentskim komponentama ide samo ono što same ispisuju, da svaka stranica ne nosi sve tekstove sajta.
  Kad "use client" komponenta (ili komponenta koju ona uvozi) zatraži novi dio prevoda, upisati ga ovdje,
  inače u pregledaču umjesto teksta stoji naziv ključa i u konzoli greška MISSING_MESSAGE.
*/
const TOP = ["Header", "Nav", "Menu", "Footer", "Thanks", "NotFound", "Chat"] as const;
const HOME = ["hero", "problem", "services", "think", "contact"] as const;

export function clientMessages(all: Messages): Messages {
  const pick = <T extends object, K extends keyof T>(from: T, keys: readonly K[]) =>
    Object.fromEntries(keys.map((k) => [k, from[k]])) as Pick<T, K>;
  const home = (all as unknown as { Home: Record<(typeof HOME)[number], unknown> }).Home;
  return { ...pick(all as unknown as Record<(typeof TOP)[number], unknown>, TOP), Home: pick(home, HOME) } as unknown as Messages;
}
