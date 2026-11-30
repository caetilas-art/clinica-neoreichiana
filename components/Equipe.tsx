"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, GraduationCap, Monitor, Quote, X } from "lucide-react";
import { WhatsAppIcon } from "./Icones";
import Reveal from "./Reveal";
import { equipe, type Profissional, type Publico } from "@/data/equipe";
import { linkWhatsApp } from "@/lib/site";

const FILTROS: { id: "todos" | Publico; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "adultos", label: "Adultos" },
  { id: "adolescentes", label: "Adolescentes" },
  { id: "casais-familia", label: "Casais e Família" },
  { id: "grupos", label: "Grupos" },
];

export default function Equipe() {
  const [filtro, setFiltro] = useState<(typeof FILTROS)[number]["id"]>("todos");
  const [aberto, setAberto] = useState<Profissional | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const lista = useMemo(
    () => (filtro === "todos" ? equipe : equipe.filter((p) => p.publicos.includes(filtro))),
    [filtro],
  );

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (aberto && !d.open) d.showModal();
    if (!aberto && d.open) d.close();
  }, [aberto]);

  return (
    <section id="equipe" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.3em] text-argila">NOSSA EQUIPE</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight font-medium text-terra sm:text-5xl">
              Conheça quem faz parte <em className="text-argila">da clínica.</em>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-texto/80">
              Psicólogos e psicoterapeutas corporais comprometidos com um cuidado ético, humano e baseado na abordagem
              corporal.
            </p>
          </div>

          <div role="group" aria-label="Filtrar por público" className="flex flex-wrap gap-2">
            {FILTROS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFiltro(f.id)}
                aria-pressed={filtro === f.id}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                  filtro === f.id ? "bg-terra text-areia shadow-md" : "bg-bege text-terra hover:bg-bege-escuro"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </Reveal>

        <ul className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {lista.map((p, i) => (
            <li key={`${filtro}-${p.id}`} className="animate-surgir" style={{ animationDelay: `${i * 70}ms` }}>
              <button type="button" onClick={() => setAberto(p)} className="group block w-full text-left">
                <div className="relative aspect-[4/5] overflow-hidden rounded-t-[7rem] rounded-b-[2rem] bg-bege">
                  <Image
                    src={p.foto}
                    alt={`Foto de ${p.nome}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-[center_30%] transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 flex items-end bg-gradient-to-t from-terra/85 via-terra/10 to-transparent p-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <p className="font-serif text-lg leading-snug text-areia italic">“{p.citacao}”</p>
                  </div>
                </div>
                <div className="mt-5 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-terra">{p.nome}</h3>
                    <p className="mt-1 text-sm leading-snug text-texto/70">{p.titulo}</p>
                  </div>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-bege-escuro text-argila transition-all group-hover:rotate-45 group-hover:border-argila group-hover:bg-argila group-hover:text-areia">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {p.especialidades.slice(0, 3).map((e) => (
                    <li key={e} className="rounded-full bg-bege px-2.5 py-1 text-[11px] font-medium text-terra">
                      {e}
                    </li>
                  ))}
                </ul>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* perfil completo */}
      <dialog
        ref={dialogRef}
        onClose={() => setAberto(null)}
        onClick={(e) => e.target === dialogRef.current && setAberto(null)}
        className="m-auto max-h-[92svh] w-[min(960px,94vw)] overflow-hidden rounded-[2rem] bg-areia p-0 text-texto shadow-2xl backdrop:bg-terra/60 backdrop:backdrop-blur-sm"
      >
        {aberto && (
          <div className="grid max-h-[92svh] overflow-y-auto md:grid-cols-[340px_1fr]">
            <div className="relative aspect-[4/5] md:aspect-auto">
              <Image src={aberto.foto} alt={`Foto de ${aberto.nome}`} fill sizes="(max-width: 768px) 94vw, 340px" className="object-cover object-[center_30%]" />
            </div>
            <div className="relative p-7 sm:p-10">
              <button
                type="button"
                onClick={() => setAberto(null)}
                className="absolute top-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-bege text-terra hover:bg-bege-escuro"
                aria-label="Fechar perfil"
              >
                <X className="h-5 w-5" />
              </button>
              <p className="text-xs font-semibold tracking-[0.25em] text-argila">{aberto.titulo.toUpperCase()}</p>
              <h3 className="mt-2 pr-10 font-serif text-4xl font-semibold text-terra">{aberto.nome}</h3>
              <p className="mt-4 leading-relaxed text-texto/85">{aberto.resumo}</p>

              <blockquote className="mt-6 flex gap-3 rounded-2xl bg-bege p-5 font-serif text-xl leading-snug text-terra italic">
                <Quote className="h-5 w-5 shrink-0 text-argila" />
                {aberto.citacao}
              </blockquote>

              <h4 className="mt-7 text-xs font-semibold tracking-[0.2em] text-argila">O QUE FAZ NA CLÍNICA</h4>
              <ul className="mt-3 space-y-2">
                {aberto.atuacao.map((a) => (
                  <li key={a} className="flex gap-3 text-[15px] leading-relaxed">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-argila" />
                    {a}
                  </li>
                ))}
              </ul>

              <h4 className="mt-7 flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-argila">
                <GraduationCap className="h-4 w-4" /> FORMAÇÃO
              </h4>
              <ul className="mt-3 flex flex-wrap gap-2">
                {aberto.formacao.map((f) => (
                  <li key={f} className="rounded-full border border-bege-escuro px-3 py-1.5 text-sm text-terra">
                    {f}
                  </li>
                ))}
              </ul>

              <p className="mt-7 flex items-center gap-2 text-sm text-texto/70">
                <Monitor className="h-4 w-4 text-argila" /> Atendimento {aberto.modalidade}
              </p>

              <a
                href={linkWhatsApp(`Olá! Vim pelo site da Clínica Neoreichiana e gostaria de agendar uma conversa com ${aberto.nome}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-argila px-7 py-4 font-semibold text-areia transition-all hover:-translate-y-0.5 hover:bg-argila-escura sm:w-auto"
              >
                <WhatsAppIcon className="h-5 w-5" /> Agendar com {aberto.primeiroNome}
              </a>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
