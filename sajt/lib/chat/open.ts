// Otvara chat prozor sa bilo kog mjesta na sajtu (meni, sekcije početne).
export const OPEN_CHAT_EVENT = "chat:open";
export const openChat = () => window.dispatchEvent(new Event(OPEN_CHAT_EVENT));
