import type Lenis from "lenis";

// Instanca glatkog skrola (postoji samo kad "smanji pokrete" nije uključeno). Meni je koristi da zaustavi skrol.
let instance: Lenis | null = null;
export const setLenis = (l: Lenis | null) => { instance = l; };
export const getLenis = () => instance;
