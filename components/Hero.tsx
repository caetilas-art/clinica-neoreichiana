import Image from "next/image";
import { ArrowDown, Leaf, MapPin, Monitor } from "lucide-react";
import { WhatsAppIcon } from "./Icones";
import { linkWhatsApp } from "@/lib/site";

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28">
      {/* formas orgânicas de fundo */}
      <div aria-hidden className="pointer-events-none absolute -top-40 -right-40 h-[520px] w-[520px] rounded-full bg-bege blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute bottom-0 -left-32 h-[380px] w-[380px] rounded-full bg-[#efe3d6] blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:px-8">
        <div className="animate-surgir">
          <p className="inline-flex items-center gap-2 rounded-full border border-argila/25 bg-areia/70 px-4 py-2 text-[10px] font-semibold tracking-[0.14em] text-argila sm:text-[11px] sm:tracking-[0.2em]">
            <Leaf className="h-3.5 w-3.5" />
            PSICOTERAPIA CORPORAL • FRANCA/SP &amp; ONLINE
          </p>

          <h1 className="mt-7 font-serif text-[2.6rem] leading-[1.05] font-medium text-terra sm:text-6xl lg:text-[4.4rem]">
            Aqui você pode ser <em className="font-semibold text-argila">como é.</em>
            <span className="mt-3 block text-[0.55em] leading-tight font-normal text-terra/85">
              Um espaço de escuta, acolhimento e cuidado.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-texto/85">
            Integramos corpo, emoções, história e vínculos para uma vida mais livre, presente e consciente.
            Atendimentos para adultos, adolescentes, casais e famílias.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#escuta"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-argila px-7 py-4 font-semibold text-areia shadow-[0_10px_30px_-10px_#8c5a3c] transition-all hover:-translate-y-0.5 hover:bg-argila-escura"
            >
              Fazer Acolhimento Interativo
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href={linkWhatsApp()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-terra/25 bg-areia px-7 py-4 font-semibold text-terra transition-all hover:-translate-y-0.5 hover:border-argila hover:text-argila"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Agendar pelo WhatsApp
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-texto/75">
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-argila" /> Presencial em Franca/SP
            </li>
            <li className="flex items-center gap-2">
              <Monitor className="h-4 w-4 text-argila" /> Online para todo o Brasil e exterior
            </li>
          </ul>
        </div>

        {/* galeria */}
        <div className="relative mx-auto w-full max-w-[560px] animate-surgir [animation-delay:150ms]">
          <div className="grid grid-cols-[1.25fr_1fr] gap-4">
            <div className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] rounded-b-[2.5rem] shadow-[0_30px_60px_-25px_#4a352566]">
              <Image
                src="/images/consultorio.jpg"
                alt="Poltrona acolhedora ao lado da janela no consultório da Clínica Neoreichiana"
                fill
                priority
                sizes="(max-width: 1024px) 55vw, 320px"
                className="object-cover transition-transform duration-[1.5s] hover:scale-105"
              />
            </div>
            <div className="mt-16 flex flex-col gap-4">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[2.5rem] rounded-tr-[6rem] shadow-[0_30px_60px_-25px_#4a352566]">
                <Image
                  src="/images/consultorio-02.jpg"
                  alt="Sala de atendimento com tapete, poltronas e banco de Bioenergética"
                  fill
                  priority
                  sizes="(max-width: 1024px) 45vw, 260px"
                  className="object-cover transition-transform duration-[1.5s] hover:scale-105"
                />
              </div>
              <p className="px-2 font-serif text-lg italic leading-snug text-terra/80">“O corpo também fala. E merece ser escutado.”</p>
            </div>
          </div>

          <div className="absolute -bottom-6 left-2 flex max-w-[260px] animate-flutuar items-center gap-4 rounded-3xl border border-bege-escuro bg-areia/95 p-4 pr-6 shadow-xl backdrop-blur sm:left-[-1.5rem]">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-terra font-serif text-xl font-semibold text-areia">
              1994
            </span>
            <p className="text-sm leading-snug text-texto">
              <strong className="font-semibold text-terra">Desde 1994</strong> cuidando do ser humano em sua totalidade
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
