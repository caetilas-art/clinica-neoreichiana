"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Feather, HeartHandshake, Lock, PenLine, Quote, RotateCcw, ScanHeart, Sparkles, Sun } from "lucide-react";
import { WhatsAppIcon } from "./Icones";
import { getProfissional } from "@/data/equipe";
import { linkWhatsApp } from "@/lib/site";
import { FRASES_RAPIDAS, type RespostaEscuta } from "@/lib/escuta";


const MAX = 2000;

export default function EspacoEscuta() {
  const [relato, setRelato] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [resposta, setResposta] = useState<RespostaEscuta | null>(null);
  const [erro, setErro] = useState("");
  const resultadoRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (resposta) resultadoRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [resposta]);

  function escolherChip(texto: string) {
    setRelato((atual) => (atual.trim() ? `${atual.trim()}. ${texto}` : texto));
    textareaRef.current?.focus();
  }

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    if (relato.trim().length < 3 || carregando) return;
    setCarregando(true);
    setErro("");
    setResposta(null);
    try {
      const [r] = await Promise.all([
        fetch("/api/escuta", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ relato }),
        }),
        new Promise((ok) => setTimeout(ok, 1400)), // tempo de respiro
      ]);
      const dados = await r.json();
      if (!r.ok) throw new Error(dados?.erro || "Não foi possível concluir agora.");
      setResposta(dados);
    } catch (err) {
      setErro(err instanceof Error ? err.message : "Algo não saiu como esperado. Tente novamente em instantes.");
    } finally {
      setCarregando(false);
    }
  }

  function recomecar() {
    setResposta(null);
    setRelato("");
    document.getElementById("escuta")?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => textareaRef.current?.focus(), 600);
  }

  const profissional = resposta ? getProfissional(resposta.profissionalId) : undefined;

  return (
    <section id="escuta" className="grao relative overflow-hidden bg-terra py-24 text-areia lg:py-32">
      <div aria-hidden className="pointer-events-none absolute -top-32 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-argila/40 blur-[120px]" />

      <div className="relative mx-auto max-w-5xl px-5 lg:px-8">
        <div className="text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-areia/20 px-4 py-2 text-[11px] font-semibold tracking-[0.25em] text-bege/90">
            <Feather className="h-3.5 w-3.5" /> ESPAÇO DE ESCUTA · PRÉ-CONSULTA
          </p>
          <h2 className="mt-6 font-serif text-4xl leading-tight font-medium sm:text-6xl">
            Como seu corpo e suas emoções <em className="text-[#e7c2a4]">estão hoje?</em>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-bege/85">
            Escreva o que você está sentindo agora ou tire uma dúvida sobre a terapia corporal. Receba uma leitura
            acolhedora do seu momento, uma prática para fazer hoje e a indicação do profissional ideal da nossa equipe.
          </p>
        </div>

        {/* caderno */}
        <form
          onSubmit={enviar}
          className="relative mt-14 rounded-[2rem] bg-[#fffdf9] p-3 text-texto shadow-[0_40px_80px_-30px_#000000aa] sm:p-4"
        >
          {/* espiral do caderno */}
          <div aria-hidden className="absolute -top-3 left-10 right-10 hidden justify-between sm:flex">
            {Array.from({ length: 14 }).map((_, i) => (
              <span key={i} className="h-6 w-2.5 rounded-full border-2 border-[#c9b8a6] bg-terra" />
            ))}
          </div>

          <div className="rounded-[1.6rem] border border-bege-escuro px-5 pt-8 pb-6 sm:px-10 sm:pt-10">
            <p className="flex items-center gap-2 text-sm font-medium text-argila">
              <PenLine className="h-4 w-4" /> Escolha a frase que mais combina com você e complemente com suas palavras:
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {FRASES_RAPIDAS.map(({ texto: chip }) => {
                const usado = relato.includes(chip);
                return (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => escolherChip(chip)}
                    disabled={usado || carregando}
                    className={`rounded-full border px-4 py-2 text-left text-sm transition-all ${
                      usado
                        ? "border-argila bg-argila text-areia"
                        : "border-bege-escuro bg-bege/60 text-terra hover:-translate-y-0.5 hover:border-argila/50 hover:bg-bege"
                    }`}
                  >
                    {chip}
                  </button>
                );
              })}
            </div>

            <label htmlFor="relato" className="sr-only">
              Escreva o que você está sentindo
            </label>
            <textarea
              id="relato"
              ref={textareaRef}
              value={relato}
              onChange={(e) => setRelato(e.target.value.slice(0, MAX))}
              rows={6}
              placeholder="Querido diário… hoje eu me sinto…"
              className="caderno mt-6 block w-full resize-y rounded-xl border-0 px-1 font-serif text-[1.35rem] leading-[36px] text-terra placeholder:text-terra/35 focus:ring-0 focus:outline-none"
              style={{ backgroundAttachment: "local" }}
            />

            <div className="mt-5 flex flex-col gap-4 border-t border-bege-escuro pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-center gap-2 text-xs text-texto/60">
                <Lock className="h-3.5 w-3.5" /> Seu relato não é armazenado. {relato.length}/{MAX}
              </p>
              <button
                type="submit"
                disabled={relato.trim().length < 3 || carregando}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-argila px-7 py-4 font-semibold text-areia shadow-[0_12px_30px_-12px_#8c5a3c] transition-all hover:-translate-y-0.5 hover:bg-argila-escura disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
              >
                <Sparkles className="h-4 w-4" />
                {carregando ? "Escutando com atenção…" : "Receber Acolhimento e Indicação"}
              </button>
            </div>
          </div>
        </form>

        {/* estado de espera: respiração guiada */}
        {carregando && (
          <div className="mt-14 flex flex-col items-center text-center" aria-live="polite">
            <div className="relative grid h-32 w-32 place-items-center">
              <span className="absolute inset-0 animate-respirar rounded-full bg-[#e7c2a4]/30" />
              <span className="absolute inset-5 animate-respirar rounded-full bg-[#e7c2a4]/40 [animation-delay:400ms]" />
              <span className="relative h-10 w-10 rounded-full bg-[#e7c2a4]" />
            </div>
            <p className="mt-6 font-serif text-2xl italic text-bege">Enquanto isso, respire fundo…</p>
            <p className="mt-1 text-sm text-bege/70">inspire em 4 tempos · solte em 6</p>
          </div>
        )}

        {erro && (
          <p role="alert" className="mt-8 rounded-2xl border border-[#e7c2a4]/40 bg-areia/10 p-4 text-center text-bege">
            {erro}
          </p>
        )}

        {/* resultado */}
        {resposta && (
          <div ref={resultadoRef} className="mt-16 scroll-mt-28 space-y-6 text-texto" aria-live="polite">
            <p className="text-center text-xs font-semibold tracking-[0.3em] text-bege/70">
              SEU ACOLHIMENTO · {resposta.tema.toUpperCase()}
            </p>

            <div className="grid gap-6 lg:grid-cols-2">
              <article className="flex animate-surgir flex-col rounded-[2rem] bg-areia p-8 sm:p-10">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-bege text-argila">
                  <HeartHandshake className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-serif text-3xl font-semibold text-terra">Leitura do seu momento</h3>
                <p className="mt-4 text-[17px] leading-relaxed whitespace-pre-line text-texto/90">{resposta.leituraMomento}</p>

                <div className="mt-auto pt-7">
                  {resposta.sinaisCorpo.length > 0 && (
                    <div className="rounded-2xl border border-bege-escuro bg-bege/50 p-5">
                      <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-argila">
                        <ScanHeart className="h-4 w-4" /> O QUE OBSERVAR NO SEU CORPO
                      </p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {resposta.sinaisCorpo.map((s) => (
                          <li key={s} className="rounded-full bg-areia px-3 py-1.5 text-sm text-terra">
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {resposta.afirmacao && (
                    <blockquote className="mt-4 flex gap-3 rounded-2xl bg-terra p-5 font-serif text-xl leading-snug text-areia italic">
                      <Quote className="h-5 w-5 shrink-0 text-[#e7c2a4]" />
                      {resposta.afirmacao}
                    </blockquote>
                  )}
                </div>
              </article>

              <article className="animate-surgir rounded-[2rem] bg-bege p-8 [animation-delay:200ms] sm:p-10">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-areia text-argila">
                  <Sun className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-serif text-3xl font-semibold text-terra">O que você pode fazer agora para cuidar de si</h3>
                <p className="mt-2 font-serif text-xl italic text-argila">{resposta.praticaHoje.titulo}</p>
                <ol className="mt-5 space-y-4">
                  {resposta.praticaHoje.passos.map((passo, i) => (
                    <li key={i} className="flex gap-4">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-argila font-serif text-lg font-semibold text-areia">
                        {i + 1}
                      </span>
                      <span className="pt-1 leading-relaxed text-texto/90">{passo}</span>
                    </li>
                  ))}
                </ol>
              </article>
            </div>

            {profissional && (
              <article className="animate-surgir overflow-hidden rounded-[2rem] border-2 border-[#e7c2a4] bg-areia [animation-delay:400ms]">
                <div className="grid sm:grid-cols-[260px_1fr]">
                  <div className="relative aspect-[4/5] sm:aspect-auto sm:min-h-full">
                    <Image
                      src={profissional.foto}
                      alt={`Foto de ${profissional.nome}`}
                      fill
                      sizes="(max-width: 640px) 100vw, 260px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="p-8 sm:p-10">
                    <p className="text-xs font-semibold tracking-[0.25em] text-argila">PROFISSIONAL INDICADO PARA VOCÊ CONVERSAR</p>
                    <h3 className="mt-3 font-serif text-4xl font-semibold text-terra">{profissional.nome}</h3>
                    <p className="mt-1 text-texto/75">{profissional.titulo}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {profissional.especialidades.map((e) => (
                        <li key={e} className="rounded-full bg-bege px-3 py-1 text-xs font-medium text-terra">
                          {e}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-5 leading-relaxed text-texto/90">{resposta.motivoIndicacao}</p>
                    <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                      <a
                        href={linkWhatsApp(
                          `Olá! Fiz o acolhimento no site da Clínica Neoreichiana e gostaria de agendar uma conversa com ${profissional.nome}.`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2f7d4f] px-7 py-4 font-semibold text-white shadow-[0_12px_30px_-12px_#2f7d4f] transition-all hover:-translate-y-0.5 hover:bg-[#256641]"
                      >
                        <WhatsAppIcon className="h-5 w-5" />
                        Conversar com {profissional.primeiroNome} no WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={recomecar}
                        className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-argila hover:bg-bege"
                      >
                        <RotateCcw className="h-4 w-4" /> Escrever de novo
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            )}
          </div>
        )}

        <p className="mx-auto mt-12 max-w-2xl text-center text-xs leading-relaxed text-bege/60">
          Este espaço oferece acolhimento inicial e práticas de bem-estar corporal, não substituindo diagnóstico ou
          atendimento psicológico/médico. Em situação de crise, ligue 188 (CVV, 24h) ou 192 (SAMU).
        </p>
      </div>
    </section>
  );
}
