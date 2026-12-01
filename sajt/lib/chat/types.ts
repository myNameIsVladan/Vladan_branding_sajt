// Tipovi i ograničenja koje dijele server i chat prozor.
export type ChatState = "ceka" | "hermes" | "vladan" | "zatvoren";
export type ChatAuthor = "posjetilac" | "vladan" | "hermes" | "sistem";
/** Tekst sistemske poruke je šifra; chat prozor je prevodi. */
export type SystemCode = "hermes_preuzeo" | "vladan_ukljucio" | "hermes_nedostupan" | "mejl_sacuvan" | "razgovor_zavrsen";

export type ChatMessage = { id: number; od: ChatAuthor; tekst: string; predaja: boolean; stigla: string };

export type ChatView = {
  stanje: ChatState;
  /** Hermes upravo sastavlja odgovor. */
  pise: boolean;
  trebaVladana: boolean;
  /** Obavještenje je stvarno stiglo Vladanu. */
  obavijesten: boolean;
  poruke: ChatMessage[];
};

/** Kad Vladan vodi razgovor, Hermes se vraća tek ako posjetilac čeka ovoliko (i Vladan duže ćuti). */
export const CHAT_RETURN_SECONDS = 120;
/** Poslije ovoliko bez poruke pregledač zaboravlja razgovor (zajednički računar). */
export const CHAT_FORGET_MS = 24 * 60 * 60 * 1000;
export const CHAT_MAX_TEXT = 1000;
export const CHAT_TOKEN_KEY = "chat-token";
