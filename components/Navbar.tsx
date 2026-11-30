"use client";

import { useEffect, useState } from "react";
import { CalendarHeart, Menu, X } from "lucide-react";
import Logo from "./Logo";
import { NAV, linkWhatsApp } from "@/lib/site";

export default function Navbar() {
  const [rolou, setRolou] = useState(false);
  const [aberto, setAberto] = useState(false);
  const [ativo, setAtivo] = useState("");

  useEffect(() => {
    const onScroll = () => setRolou(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const secoes = NAV.map((n) => document.querySelector(n.href)).filter(Boolean) as Element[];
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setAtivo(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    secoes.forEach((s) => obs.observe(s));
    return () => {
      window.removeEventListener("scroll", onScroll);
      obs.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = aberto ? "hidden" : "";
  }, [aberto]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        rolou || aberto ? "bg-areia/90 shadow-[0_1px_0_#e6dccf] backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8" aria-label="Principal">
        <a href="#inicio" aria-label="Clínica Neoreichiana — início" onClick={() => setAberto(false)}>
          <Logo />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors hover:text-argila ${
                  ativo === item.href ? "text-argila" : "text-texto/80"
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-4 -bottom-0.5 h-px origin-left bg-argila transition-transform duration-300 ${
                    ativo === item.href ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={linkWhatsApp()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-argila px-5 py-2.5 text-sm font-semibold text-areia shadow-sm transition-all hover:-translate-y-0.5 hover:bg-argila-escura hover:shadow-md sm:inline-flex"
          >
            <CalendarHeart className="h-4 w-4" />
            Agendar Sessão
          </a>
          <button
            type="button"
            onClick={() => setAberto((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-full text-terra transition hover:bg-bege lg:hidden"
            aria-label={aberto ? "Fechar menu" : "Abrir menu"}
            aria-expanded={aberto}
          >
            {aberto ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      <div
        className={`overflow-hidden transition-[max-height,opacity] duration-500 lg:hidden ${
          aberto ? "max-h-[100svh] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex h-[calc(100svh-5rem)] flex-col gap-1 bg-areia px-5 pb-10 pt-4">
          {NAV.map((item, i) => (
            <li key={item.href} className="border-b border-bege-escuro/70">
              <a
                href={item.href}
                onClick={() => setAberto(false)}
                className="flex items-baseline gap-4 py-4 font-serif text-3xl text-terra"
              >
                <span className="font-sans text-xs text-argila">0{i + 1}</span>
                {item.label}
              </a>
            </li>
          ))}
          <li className="mt-6">
            <a
              href={linkWhatsApp()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-argila px-6 py-4 font-semibold text-areia"
            >
              <CalendarHeart className="h-5 w-5" /> Agendar Sessão
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
