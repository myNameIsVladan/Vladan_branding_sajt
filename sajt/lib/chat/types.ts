// Tipovi i ograničenja koje dijele server i chat prozor.
export type ChatState = "ceka" | "hermes" | "vladan" | "zatvoren";
export type ChatAuthor = "posjetilac" | "vladan" | "hermes" | "sistem";
/** Tekst sistemske poruke je šifra; chat prozor je prevodi. */
export type SystemCode = "hermes_preuzeo" | "vladan_ukljucio" | "hermes_nedostupan" | "mejl_sacuvan" | "razgovor_zavrsen";

export type ChatMessage = { id: number; od: ChatAuthor; tekst: string; predaja: boolean; stigla: string };

export type ChatView = {
  stanje: ChatState;
  /** Sekunde do Hermesovog preuzimanja; null kad se ne odbrojava. */
  hermesZa: number | null;
  /** Hermes upravo sastavlja odgovor. */
  pise: boolean;
  trebaVladana: boolean;
  imaMejl: boolean;
  /** Obavještenje je stvarno stiglo Vladanu. */
  obavijesten: boolean;
  poruke: ChatMessage[];
};

export const CHAT_WAIT_SECONDS = 120;
export const CHAT_MAX_TEXT = 1000;
export const CHAT_TOKEN_KEY = "chat-token";
