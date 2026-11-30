import { Link } from "@/i18n/navigation";
import type { WorkLink } from "@/lib/site";

/*
  Dugme rada (S.06 na početnoj i /radovi). U posebnom fajlu, da /radovi ne uvozi animaciju S.06
  (works-motion), a sa njom i GSAP prije prvog prikaza.
*/

export type Work = { kicker: string; name: string; text: string; tags: string; alt: string };

export function WorkAction({ link, label, primary }: { link: WorkLink; label: string; primary: boolean }) {
  const cls = `btn ${primary ? "btn-lime" : "ghost"}`;
  return link.external ? (
    <a className={cls} href={link.href} target="_blank" rel="noopener noreferrer">{label} ↗</a>
  ) : (
    <Link className={cls} href={link.href}>{label} →</Link>
  );
}
