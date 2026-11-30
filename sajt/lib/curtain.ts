export const CURTAIN_EVENT = "curtain:go";

/** Navigacija kroz zavjesu. Vraća false ako zavjese nema (tada pozivalac sam navigira). */
export function throughCurtain(href: string): boolean {
  return !window.dispatchEvent(new CustomEvent(CURTAIN_EVENT, { detail: href, cancelable: true }));
}
