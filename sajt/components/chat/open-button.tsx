"use client";

import type { ReactNode } from "react";
import { openChat } from "@/lib/chat/open";

/** Dugme koje otvara chat, za sekcije koje se crtaju na serveru. */
export function OpenChatButton({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <button type="button" className={className} onClick={openChat}>
      {children}
    </button>
  );
}
