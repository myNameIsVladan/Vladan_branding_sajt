import { ScrollTrigger } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";

/**
 * Poravna stranicu na sidro iz adrese (npr. /#kontakt). Kačenja produže stranicu poslije prvog skoka,
 * pa se prvo ponovo izmjere pragovi. Traži se samo vidljiv element, jer Next drži stare stranice sakrivene.
 */
export function alignToHash() {
  ScrollTrigger.sort();
  ScrollTrigger.refresh();
  const id = window.location.hash.slice(1);
  if (!id) return;
  const target = [...document.querySelectorAll<HTMLElement>(`[id="${CSS.escape(id)}"]`)].find((el) => el.offsetParent !== null);
  if (!target) return;
  const lenis = getLenis();
  if (lenis) {
    lenis.resize();
    lenis.scrollTo(target, { offset: -64, immediate: true, force: true });
  } else target.scrollIntoView();
}
