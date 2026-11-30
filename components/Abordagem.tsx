"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, CalendarHeart, ChevronDown, CirclePlay, HelpCircle, MapPin, Sparkles, X } from "lucide-react";
import Reveal from "./Reveal";
import VideoPratica from "./VideoPratica";
import { WhatsAppIcon } from "./Icones";
import { ABORDAGENS, MODALIDADES } from "@/data/praticas";
import { linkWhatsApp } from "@/lib/site";

export default function Abordagem() {
  const [aba, setAba] = useState(0);
  const [tecnicaId, setTecnicaId] = useState<string | null>(null);
  const [modalidadeId, setModalidadeId] = useState<string | null>(null);
  const notaTecnicaRef = useRef<HTMLDivElement>(null);
  const notaModalidadeRef = useRef<HTMLDivElement>(null);

  const atual = ABORDAGENS[aba];
  const IconeAtual = atual.icone;
  const tecnica = atual.tecnicas.find((t) => t.id === tecnicaId) ?? null;
  const modalidade = MODALIDADES.find((m) => m.id === modalidadeId) ?? null;

  useEffect(() => {
    if (tecnica) notaTecnicaRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [tecnica]);
  useEffect(() => {
    if (modalidade) notaModalidadeRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [modalidade]);

  function trocarAba(i: number) {
    setAba(i);
    setTecnicaId(null);
  }

  return (
    <section id="abordagem" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-semibold tracking-[0.3em] text-argila">PSICOTERAPIA CORPORAL NEOREICHIANA</p>
          <blockquote className="mt-6 font-serif text-3xl leading-snug font-medium text-terra sm:text-[2.75rem] sm:leading-[1.2]">
            “O corpo não mente. Ele guarda nossa história, revela nossas defesas e expressa aquilo que{" "}
            <em className="text-argila">ainda não conseguimos colocar em palavras.</em>”
          </blockquote>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-texto/80">
            Na psicoterapia corporal, a conversa é só uma parte do encontro. Respiração, postura, tensões, gestos e
            movimentos também são escutados, porque corpo e mente não estão separados.
          </p>
        </Reveal>

        {/* abas das abordagens */}
        <Reveal delay={100} className="mt-16">
          <div role="tablist" aria-label="Abordagens" className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] sm:justify-center">
            {ABORDAGENS.map((a, i) => (
              <button
                key={a.id}
                role="tab"
                id={`tab-${a.id}`}
                aria-selected={aba === i}
                aria-controls={`painel-${a.id}`}
                onClick={() => trocarAba(i)}
                className={`shrink-0 cursor-pointer rounded-full px-5 py-3 text-sm font-semibold transition-all ${
                  aba === i ? "bg-terra text-areia shadow-md" : "bg-bege text-terra hover:bg-bege-escuro"
                }`}
              >
                {a.nome}
              </button>
            ))}
          </div>

          <div
            key={atual.id}
            role="tabpanel"
            id={`painel-${atual.id}`}
            aria-labelledby={`tab-${atual.id}`}
            className="mt-6 animate-surgir rounded-[2.5rem] border border-bege-escuro bg-bege/60 p-6 sm:p-12"
          >
            <div className="grid gap-8 lg:grid-cols-[auto_1fr_auto] lg:items-center">
              <div className="relative grid h-28 w-28 place-items-center">
                <span className="absolute inset-0 animate-respirar rounded-full bg-argila/15" />
                <span className="relative grid h-20 w-20 place-items-center rounded-full bg-argila text-areia">
                  <IconeAtual className="h-9 w-9" strokeWidth={1.5} />
                </span>
              </div>
              <div>
                <h3 className="font-serif text-3xl font-semibold text-terra">{atual.nome}</h3>
                <p className="mt-1 font-serif text-xl italic text-argila">{atual.resumo}</p>
                <p className="mt-4 max-w-2xl leading-relaxed text-texto/85">{atual.texto}</p>
              </div>
              <div>
                <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-argila">EXPERIMENTE UMA PRÁTICA</p>
                <ul className="flex flex-wrap gap-2 lg:flex-col">
                  {atual.tecnicas.map((t) => {
                    const ativa = tecnicaId === t.id;
                    return (
                      <li key={t.id}>
                        <button
                          type="button"
                          onClick={() => setTecnicaId(ativa ? null : t.id)}
                          aria-expanded={ativa}
                          aria-controls="nota-tecnica"
                          className={`group flex w-full cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 text-left text-sm font-medium transition-all ${
                            ativa
                              ? "border-argila bg-argila text-areia shadow-md"
                              : "border-argila/25 bg-areia text-terra hover:-translate-y-0.5 hover:border-argila hover:shadow-sm"
                          }`}
                        >
                          <CirclePlay
                            className={`h-4 w-4 shrink-0 transition-transform group-hover:scale-110 ${ativa ? "text-areia" : "text-argila"}`}
                          />
                          {t.nome}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            {/* nota da técnica */}
            {tecnica && (
              <div
                ref={notaTecnicaRef}
                id="nota-tecnica"
                key={tecnica.id}
                className="nota-entrada mt-10 grid scroll-mt-28 gap-8 rounded-[2rem] border border-bege-escuro bg-areia p-5 shadow-[0_30px_60px_-35px_#4a3525] sm:p-8 lg:grid-cols-[1.05fr_1fr]"
              >
                <div>
                  <VideoPratica video={tecnica.video} rotulo={tecnica.nome} />
                  <p className="mt-3 text-xs text-texto/55">{tecnica.video.descricao}. Vídeo livre de direitos (licença Pexels).</p>
                </div>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setTecnicaId(null)}
                    aria-label="Fechar prática"
                    className="absolute -top-1 right-0 grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-bege text-terra hover:bg-bege-escuro"
                  >
                    <X className="h-4 w-4" />
                  </button>
                  <p className="text-xs font-semibold tracking-[0.2em] text-argila">{atual.nome.toUpperCase()}</p>
                  <h4 className="mt-1 pr-10 font-serif text-3xl font-semibold text-terra">{tecnica.nome}</h4>

                  <h5 className="mt-5 flex items-center gap-2 text-sm font-semibold text-terra">
                    <Sparkles className="h-4 w-4 text-argila" /> Como praticar
                  </h5>
                  <ol className="mt-3 space-y-2.5">
                    {tecnica.comoPraticar.map((passo, i) => (
                      <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-texto/90">
                        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-bege font-serif text-sm font-semibold text-argila">
                          {i + 1}
                        </span>
                        {passo}
                      </li>
                    ))}
                  </ol>

                  <h5 className="mt-6 text-sm font-semibold text-terra">O que transforma no seu corpo e nas emoções</h5>
                  <p className="mt-2 text-[15px] leading-relaxed text-texto/85">{tecnica.transforma}</p>

                  <div className="mt-6 flex flex-col gap-3 rounded-2xl bg-bege/70 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-texto/80">
                      Quer viver essa prática com acompanhamento? Atendemos em Franca/SP e online.
                    </p>
                    <a
                      href={linkWhatsApp(
                        `Olá! Vi a prática "${tecnica.nome}" (${atual.nome}) no site da Clínica Neoreichiana e gostaria de agendar uma sessão.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-argila px-4 py-2 text-sm font-semibold text-argila transition-colors hover:bg-argila hover:text-areia"
                    >
                      <CalendarHeart className="h-4 w-4" /> Agendar sessão
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Reveal>

        {/* modalidades */}
        <div className="mt-24">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h3 className="font-serif text-4xl font-medium text-terra">Modalidades de atendimento</h3>
            <p className="flex items-center gap-2 text-texto/70">
              <MapPin className="h-4 w-4 text-argila" /> Presencial em Franca/SP · Online para todo o Brasil e exterior
            </p>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MODALIDADES.map((m, i) => {
              const Icone = m.icone;
              const ativa = modalidadeId === m.id;
              return (
                <Reveal key={m.id} delay={i * 90} as="article">
                  <button
                    type="button"
                    onClick={() => setModalidadeId(ativa ? null : m.id)}
                    aria-expanded={ativa}
                    aria-controls="nota-modalidade"
                    className={`group flex h-full w-full cursor-pointer flex-col rounded-[2rem] border p-7 text-left transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_25px_50px_-30px_#4a3525] ${
                      ativa ? "border-argila bg-areia shadow-[0_25px_50px_-30px_#4a3525]" : "border-bege-escuro bg-areia hover:border-argila/30"
                    }`}
                  >
                    <span
                      className={`grid h-14 w-14 place-items-center rounded-2xl transition-colors duration-500 ${
                        ativa ? "bg-argila text-areia" : "bg-bege text-argila group-hover:bg-argila group-hover:text-areia"
                      }`}
                    >
                      <Icone className="h-6 w-6" strokeWidth={1.6} />
                    </span>
                    <h4 className="mt-6 font-serif text-2xl font-semibold text-terra">{m.titulo}</h4>
                    <p className="mt-1 text-xs font-semibold tracking-wider text-argila uppercase">{m.publico}</p>
                    <p className="mt-4 flex-1 text-[15px] leading-relaxed text-texto/80">{m.texto}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-argila">
                      {ativa ? "Fechar" : "Clique para saber mais"}
                      <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${ativa ? "rotate-180" : "group-hover:translate-y-0.5"}`} />
                    </span>
                  </button>
                </Reveal>
              );
            })}
          </div>

          {modalidade && (
            <div
              ref={notaModalidadeRef}
              id="nota-modalidade"
              key={modalidade.id}
              className="nota-entrada mt-6 scroll-mt-28 rounded-[2.5rem] border border-bege-escuro bg-bege/70 p-6 sm:p-10"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold tracking-[0.2em] text-argila">{modalidade.publico.toUpperCase()}</p>
                  <h4 className="mt-1 font-serif text-3xl font-semibold text-terra sm:text-4xl">{modalidade.titulo}</h4>
                </div>
                <button
                  type="button"
                  onClick={() => setModalidadeId(null)}
                  aria-label="Fechar"
                  className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full bg-areia text-terra hover:bg-bege-escuro"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-8 grid gap-8 lg:grid-cols-3">
                <div>
                  <h5 className="text-sm font-semibold text-terra">Como funciona na prática</h5>
                  <ul className="mt-3 space-y-3">
                    {modalidade.comoFunciona.map((c) => (
                      <li key={c} className="flex gap-3 text-[15px] leading-relaxed text-texto/85">
                        <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-argila" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h5 className="text-sm font-semibold text-terra">Para quem é indicada</h5>
                  <p className="mt-3 text-[15px] leading-relaxed text-texto/85">{modalidade.paraQuem}</p>
                </div>
                <div>
                  <h5 className="flex items-center gap-2 text-sm font-semibold text-terra">
                    <HelpCircle className="h-4 w-4 text-argila" /> Dúvidas comuns
                  </h5>
                  <dl className="mt-3 space-y-4">
                    {modalidade.duvidas.map((d) => (
                      <div key={d.p}>
                        <dt className="font-serif text-lg font-semibold text-terra">{d.p}</dt>
                        <dd className="text-[15px] leading-relaxed text-texto/85">{d.r}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <a
                href={linkWhatsApp(modalidade.mensagemWhatsApp)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full border border-argila bg-areia px-5 py-2.5 text-sm font-semibold text-argila transition-colors hover:bg-argila hover:text-areia"
              >
                <WhatsAppIcon className="h-4 w-4" /> Agendar {modalidade.titulo} no WhatsApp
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
