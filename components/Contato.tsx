import { ArrowUpRight, Clock3, MapPin, Monitor } from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "./Icones";
import Reveal from "./Reveal";
import { ENDERECO, INSTAGRAM_HANDLE, INSTAGRAM_URL, WHATSAPP_EXIBICAO, linkWhatsApp } from "@/lib/site";

export default function Contato() {
  return (
    <section id="contato" className="bg-bege/60 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.3em] text-argila">VAMOS CONVERSAR?</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight font-medium text-terra sm:text-6xl">
              Seu bem-estar também <em className="text-argila">importa.</em>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-texto/80">
              Se você sente que é o momento de cuidar de você, estamos aqui para acolher a sua história. Agende sua
              primeira conversa — estamos te esperando.
            </p>

            <div className="mt-10 space-y-3">
              <a
                href={linkWhatsApp()}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-5 rounded-3xl bg-argila p-5 text-areia transition-all hover:-translate-y-0.5 hover:bg-argila-escura"
              >
                <span className="grid h-14 w-14 place-items-center rounded-full bg-areia/15">
                  <WhatsAppIcon className="h-7 w-7" />
                </span>
                <span className="flex-1">
                  <span className="block text-sm text-bege/80">WhatsApp · agendamentos</span>
                  <span className="block font-serif text-2xl font-semibold">{WHATSAPP_EXIBICAO}</span>
                </span>
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45" />
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-5 rounded-3xl border border-bege-escuro bg-areia p-5 transition-all hover:-translate-y-0.5 hover:border-argila/40"
              >
                <span className="grid h-14 w-14 place-items-center rounded-full bg-bege text-argila">
                  <InstagramIcon className="h-6 w-6" />
                </span>
                <span className="flex-1">
                  <span className="block text-sm text-texto/60">Instagram</span>
                  <span className="block font-serif text-2xl font-semibold text-terra">{INSTAGRAM_HANDLE}</span>
                </span>
                <ArrowUpRight className="h-5 w-5 text-argila transition-transform group-hover:rotate-45" />
              </a>

              <a
                href={ENDERECO.mapa}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-5 rounded-3xl border border-bege-escuro bg-areia p-5 transition-all hover:-translate-y-0.5 hover:border-argila/40"
              >
                <span className="grid h-14 w-14 place-items-center rounded-full bg-bege text-argila">
                  <MapPin className="h-6 w-6" />
                </span>
                <span className="flex-1">
                  <span className="block text-sm text-texto/60">Endereço</span>
                  <span className="block font-semibold text-terra">{ENDERECO.linha1}</span>
                  <span className="block text-sm text-texto/70">{ENDERECO.linha2}</span>
                </span>
                <ArrowUpRight className="h-5 w-5 text-argila transition-transform group-hover:rotate-45" />
              </a>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-texto/70">
              <li className="flex items-center gap-2">
                <Monitor className="h-4 w-4 text-argila" /> Online para todo o Brasil e exterior
              </li>
              <li className="flex items-center gap-2">
                <Clock3 className="h-4 w-4 text-argila" /> Horários combinados com cada profissional
              </li>
            </ul>
          </Reveal>

          <Reveal delay={120} className="min-h-[420px] overflow-hidden rounded-[2.5rem] border border-bege-escuro shadow-[0_30px_60px_-35px_#4a3525]">
            <iframe
              title="Mapa da Clínica Neoreichiana em Franca/SP"
              src="https://maps.google.com/maps?q=R.%20Profa.%20Am%C3%A1lia%20Pimentel%2C%202720%20-%20S%C3%A3o%20Jos%C3%A9%2C%20Franca%20-%20SP%2C%2014403-440&z=16&output=embed"
              className="h-full min-h-[420px] w-full grayscale-[35%] sepia-[20%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
