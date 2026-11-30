"use client";

import { useState } from "react";
import { Footprints, HeartHandshake, PersonStanding, User, Users, Waves, Wind, Flower2 } from "lucide-react";
import Reveal from "./Reveal";

const ABORDAGENS = [
  {
    id: "bioenergetica",
    nome: "Análise Bioenergética",
    icone: Footprints,
    resumo: "Energia, respiração e enraizamento.",
    texto:
      "Criada por Alexander Lowen a partir do trabalho de Reich, a Bioenergética olha para a forma como a energia circula no corpo. Por meio da respiração, do enraizamento (a conexão dos pés com o chão) e de exercícios expressivos, ajuda a soltar tensões crônicas e a recuperar vitalidade, prazer e presença.",
    praticas: ["Respiração consciente", "Enraizamento", "Exercícios expressivos"],
  },
  {
    id: "biossintese",
    nome: "Biossíntese",
    icone: Waves,
    resumo: "Integração entre sentir, pensar e agir.",
    texto:
      "Desenvolvida por David Boadella, a Biossíntese busca integrar três fluxos da vida: o movimento, a emoção e o pensamento. Trabalha com centramento, enraizamento e contato, de forma sensível e gradual — um caminho muito acolhedor para quem precisa de segurança para se abrir.",
    praticas: ["Centramento", "Contato e vínculo", "Ritmo respeitoso"],
  },
  {
    id: "reichiana",
    nome: "Análise Reichiana",
    icone: Wind,
    resumo: "A couraça e a história no corpo.",
    texto:
      "Wilhelm Reich percebeu que as nossas defesas emocionais se instalam no corpo como uma “couraça” muscular. A Análise Reichiana trabalha essas tensões — nos olhos, na mandíbula, no peito, no diafragma — para que a energia e as emoções voltem a fluir com mais liberdade.",
    praticas: ["Leitura corporal", "Dissolução de couraças", "Expressão emocional"],
  },
  {
    id: "biossistemica",
    nome: "Biossistêmica",
    icone: Flower2,
    resumo: "O corpo em relação e em sistema.",
    texto:
      "Desenvolvida por Maurizio Stupiggia, a Biossistêmica compreende a pessoa em relação: com o próprio corpo, com o outro e com o ambiente. Integra a psicoterapia corporal ao olhar sistêmico e relacional, com atenção especial às memórias e ao trauma.",
    praticas: ["Olhar relacional", "Memória corporal", "Regulação"],
  },
];

const MODALIDADES = [
  {
    icone: User,
    titulo: "Terapia Individual",
    publico: "Adultos, Adolescentes e Idosos",
    texto: "Um espaço só seu para compreender a si mesmo, suas emoções e sua história — presencial ou online.",
  },
  {
    icone: HeartHandshake,
    titulo: "Terapia de Casal e Familiar",
    publico: "Casais e Famílias",
    texto: "Fortalecimento de vínculos, comunicação e compreensão das dinâmicas que se repetem nas relações.",
  },
  {
    icone: Users,
    titulo: "Grupos Terapêuticos",
    publico: "Adultos e Adolescentes",
    texto: "Experiências compartilhadas de desenvolvimento, como Corpo Vivo, Regulação Emocional e Projeto Travessias.",
  },
  {
    icone: PersonStanding,
    titulo: "Grupos de Movimento",
    publico: "Vivência e Expressão Corporal",
    texto: "Encontros para despertar o corpo pelo movimento, liberar emoções guardadas e se expressar com liberdade.",
  },
];

export default function Abordagem() {
  const [aba, setAba] = useState(0);
  const atual = ABORDAGENS[aba];
  const IconeAtual = atual.icone;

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
            movimentos também são escutados — porque corpo e mente não estão separados.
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
                onClick={() => setAba(i)}
                className={`shrink-0 rounded-full px-5 py-3 text-sm font-semibold transition-all ${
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
            className="mt-6 grid animate-surgir gap-8 rounded-[2.5rem] border border-bege-escuro bg-bege/60 p-8 sm:p-12 lg:grid-cols-[auto_1fr_auto] lg:items-center"
          >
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
            <ul className="flex flex-wrap gap-2 lg:flex-col">
              {atual.praticas.map((p) => (
                <li key={p} className="rounded-full border border-argila/25 bg-areia px-4 py-2 text-sm text-terra">
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* modalidades */}
        <div className="mt-24">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h3 className="font-serif text-4xl font-medium text-terra">Modalidades de atendimento</h3>
            <p className="text-texto/70">Presencial em Franca/SP · Online para todo o Brasil e exterior</p>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MODALIDADES.map((m, i) => {
              const Icone = m.icone;
              return (
                <Reveal key={m.titulo} delay={i * 90} as="article">
                  <div className="group h-full rounded-[2rem] border border-bege-escuro bg-areia p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-argila/30 hover:shadow-[0_25px_50px_-30px_#4a3525]">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-bege text-argila transition-colors duration-500 group-hover:bg-argila group-hover:text-areia">
                      <Icone className="h-6 w-6" strokeWidth={1.6} />
                    </span>
                    <h4 className="mt-6 font-serif text-2xl font-semibold text-terra">{m.titulo}</h4>
                    <p className="mt-1 text-xs font-semibold tracking-wider text-argila uppercase">{m.publico}</p>
                    <p className="mt-4 text-[15px] leading-relaxed text-texto/80">{m.texto}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
