// Navigacija sajta. Linkovi ka sekcijama početne idu na sidra; /hermes i /radovi/* dolaze u fazi 6.
export const NAV = [
  { key: "usluge", href: "/#usluge" },
  { key: "radovi", href: "/#radovi" },
  { key: "hermes", href: "/#hermes" },
  { key: "oMeni", href: "/#o-meni" },
  { key: "kontakt", href: "/#kontakt" },
] as const;

export type NavKey = (typeof NAV)[number]["key"];

export const CONTACT = {
  email: "kontakt@vladandjurovic.me",
  github: "https://github.com/myNameIsVladan",
  linkedin: "https://www.linkedin.com/in/vladan-%C4%91urovi%C4%87/", // privremeno, profil se sređuje kasnije
};

// Ista vrijednost kao u dizajnu: localStorage "tema" = "light" | "dark", inače sistemska postavka.
export const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("tema");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme="light";}})();`;
