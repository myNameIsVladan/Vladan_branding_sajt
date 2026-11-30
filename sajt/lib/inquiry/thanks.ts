// Podaci koje upitnik ostavlja za /hvala. Idu kroz sessionStorage, da ime i mejl nikad ne budu u adresi stranice.
export const THANKS_KEY = "upit-hvala";

export type ThanksData = {
  name: string;
  email: string;
  need: string;
  at: number;
  steps: { mail: boolean; telegram: boolean; saved: boolean };
};
