// Zaštita od spama bez spoljnog servisa. Brojači su u memoriji (jedan kontejner) i brišu se pri restartu.
const HOUR = 60 * 60 * 1000;
const hits = new Map<string, number[]>();

/** true ako je ključ već potrošio svoj broj pokušaja u zadatom periodu. Dozvoljeni pokušaj se broji. */
export function limited(key: string, max: number, windowMs = HOUR): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  const over = recent.length >= max;
  if (!over) recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (now - (v.at(-1) ?? 0) > 24 * HOUR) hits.delete(k);
  return over;
}
