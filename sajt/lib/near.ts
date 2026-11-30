/**
 * Pozove `run` jednom, kad element dođe na jedan ekran ispod vidljivog dijela. Tako se pri učitavanju
 * priprema samo ono što je blizu, umjesto svih animacija stranice odjednom (to je kočilo telefon).
 * `run` dobija true ako je element već na ekranu (npr. skok na sidro): tada se ne smije sakriti, jer bi trepnuo.
 * Vraća funkciju koja prekida čekanje.
 */
export function whenNear(el: Element, run: (inView: boolean) => void): () => void {
  const io = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      run(entry.boundingClientRect.top < window.innerHeight);
    },
    { rootMargin: "0px 0px 100% 0px" },
  );
  io.observe(el);
  return () => io.disconnect();
}
