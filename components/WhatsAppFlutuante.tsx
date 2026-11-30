"use client";

import { useEffect, useState } from "react";
import { WhatsAppIcon } from "./Icones";
import { linkWhatsApp } from "@/lib/site";

export default function WhatsAppFlutuante() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisivel(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={linkWhatsApp()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar pelo WhatsApp"
      className={`fixed right-5 bottom-5 z-40 flex items-center gap-2 rounded-full bg-[#2f7d4f] p-4 text-white shadow-[0_15px_35px_-10px_#2f7d4f] transition-all duration-500 hover:scale-105 hover:bg-[#256641] sm:pr-6 ${
        visivel ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <WhatsAppIcon className="h-6 w-6" />
      <span className="hidden text-sm font-semibold sm:inline">Agendar</span>
    </a>
  );
}
