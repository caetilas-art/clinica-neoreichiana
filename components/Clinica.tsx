"use client";

import { useState } from "react";
import { BookOpen, Eye, HandHeart, ShieldCheck, Sprout } from "lucide-react";
import Reveal from "./Reveal";

const PILARES = [
  {
    icone: HandHeart,
    titulo: "Comprometimento",
    texto: "Com cada pessoa e com seu processo.",
    detalhe: "Cada história tem seu tempo. Caminhamos junto, respeitando o ritmo de quem chega.",
  },
  {
    icone: ShieldCheck,
    titulo: "Responsabilidade Ética",
    texto: "Respeito, sigilo e cuidado em cada atendimento.",
    detalhe: "O que é dito aqui, fica aqui. O cuidado começa pela confiança.",
  },
  {
    icone: BookOpen,
    titulo: "Formação Contínua",
    texto: "Estudo e desenvolvimento constante da nossa prática.",
    detalhe: "Porque nosso trabalho também precisa continuar se desenvolvendo.",
  },
  {
    icone: Eye,
    titulo: "Supervisão Clínica",
    texto: "Um olhar profissional que amplia e sustenta o cuidado.",
    detalhe: "Nenhum terapeuta cuida sozinho: a supervisão garante profundidade e segurança.",
  },
  {
    icone: Sprout,
    titulo: "Autoconhecimento",
    texto: "Cuidamos também de quem somos para estarmos presentes no encontro.",
    detalhe: "Terapeutas que fazem terapia: presença verdadeira se cultiva por dentro.",
  },
];

const MARCOS = [
  { ano: "1994", texto: "Nasce a Clínica Neoreichiana" },
  { ano: "2008", texto: "Espaço próprio em Franca/SP" },
  { ano: "Hoje", texto: "8 profissionais, presencial e online" },
];

export default function Clinica() {
  const [ativo, setAtivo] = useState(0);

  return (
    <section id="clinica" className="relative bg-bege/60 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.3em] text-argila">NOSSA HISTÓRIA</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight font-medium text-terra sm:text-5xl">
              Uma história que continua <em className="text-argila">ganhando vida.</em>
            </h2>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-texto/85">
              <p>
                A Clínica Neoreichiana nasceu em <strong className="text-terra">1994</strong> e, ao longo dos anos, foi se
                transformando e ampliando sua história. Em <strong className="text-terra">2008</strong>, ganhou seu espaço
                próprio em Franca/SP e novos profissionais foram chegando, trazendo diferentes experiências e formações.
              </p>
              <p>
                O que nos une é um mesmo olhar: compreender a pessoa em sua totalidade —{" "}
                <span className="font-serif text-2xl italic text-argila">porque, para nós, cuidar é olhar para o todo.</span>
              </p>
            </div>

            <ol className="mt-10 grid grid-cols-3 gap-3 border-t border-terra/15 pt-8">
              {MARCOS.map((m) => (
                <li key={m.ano}>
                  <span className="font-serif text-3xl font-semibold text-terra">{m.ano}</span>
                  <p className="mt-1 text-sm leading-snug text-texto/70">{m.texto}</p>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={120}>
            <p className="text-xs font-semibold tracking-[0.3em] text-argila">NOSSOS PRINCÍPIOS</p>
            <h3 className="mt-4 font-serif text-3xl leading-tight text-terra">Cuidar exige presença, ética e compromisso.</h3>

            <ul className="mt-8 space-y-3" role="list">
              {PILARES.map((p, i) => {
                const Icone = p.icone;
                const aberto = ativo === i;
                return (
                  <li key={p.titulo}>
                    <button
                      type="button"
                      onMouseEnter={() => setAtivo(i)}
                      onFocus={() => setAtivo(i)}
                      onClick={() => setAtivo(i)}
                      aria-expanded={aberto}
                      className={`group flex w-full items-start gap-5 rounded-3xl border p-5 text-left transition-all duration-500 ${
                        aberto
                          ? "border-argila/30 bg-areia shadow-[0_20px_40px_-25px_#4a352580]"
                          : "border-transparent bg-transparent hover:bg-areia/60"
                      }`}
                    >
                      <span
                        className={`grid h-12 w-12 shrink-0 place-items-center rounded-full transition-colors duration-500 ${
                          aberto ? "bg-argila text-areia" : "bg-areia text-argila"
                        }`}
                      >
                        <Icone className="h-5 w-5" />
                      </span>
                      <span className="flex-1">
                        <span className="flex items-baseline gap-3">
                          <span className="font-sans text-xs text-argila/70">0{i + 1}</span>
                          <span className="font-serif text-2xl font-semibold text-terra">{p.titulo}</span>
                        </span>
                        <span className="mt-1 block text-texto/80">{p.texto}</span>
                        <span
                          className={`grid transition-all duration-500 ${aberto ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                        >
                          <span className="overflow-hidden text-sm italic text-argila">{p.detalhe}</span>
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
