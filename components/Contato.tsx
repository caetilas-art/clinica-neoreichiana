import { ArrowUpRight, Clock3, MapPin, Monitor, Phone } from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "./Icones";
import Reveal from "./Reveal";
import { ENDERECO, HORARIOS, INSTAGRAM_HANDLE, INSTAGRAM_URL, TELEFONE_FIXO, TELEFONE_FIXO_LINK, WHATSAPP_EXIBICAO, linkWhatsApp } from "@/lib/site";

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
              primeira conversa em Franca/SP ou online. Estamos te esperando.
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
                href={TELEFONE_FIXO_LINK}
                className="group flex items-center gap-5 rounded-3xl border border-bege-escuro bg-areia p-5 transition-all hover:-translate-y-0.5 hover:border-argila/40"
              >
                <span className="grid h-14 w-14 place-items-center rounded-full bg-bege text-argila">
                  <Phone className="h-6 w-6" />
                </span>
                <span className="flex-1">
                  <span className="block text-sm text-texto/60">Telefone fixo da clínica</span>
                  <span className="block font-serif text-2xl font-semibold text-terra">{TELEFONE_FIXO}</span>
                </span>
                <ArrowUpRight className="h-5 w-5 text-argila transition-transform group-hover:rotate-45" />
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

          </Reveal>

          <Reveal delay={120} className="flex flex-col gap-5">
            <div className="min-h-[360px] flex-1 overflow-hidden rounded-[2.5rem] border border-bege-escuro shadow-[0_30px_60px_-35px_#4a3525]">
              <iframe
                title="Mapa da Clínica Neoreichiana em Franca/SP"
                src="https://maps.google.com/maps?q=R.%20Profa.%20Am%C3%A1lia%20Pimentel%2C%202720%20-%20S%C3%A3o%20Jos%C3%A9%2C%20Franca%20-%20SP%2C%2014403-440&z=16&output=embed"
                className="h-full min-h-[360px] w-full grayscale-[35%] sepia-[20%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="rounded-[2rem] bg-terra p-7 text-bege sm:p-8">
              <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-[#e7c2a4]">
                <Clock3 className="h-4 w-4" /> HORÁRIO DE ATENDIMENTO
              </p>
              <div className="mt-5 grid gap-6 sm:grid-cols-2">
                <div>
                  <h3 className="flex items-center gap-2 font-serif text-xl font-semibold text-areia">
                    <MapPin className="h-4 w-4 text-[#e7c2a4]" /> Presencial em Franca/SP
                  </h3>
                  <p className="mt-2 font-semibold text-areia">{HORARIOS.presencial}</p>
                  <p className="mt-1 text-sm leading-relaxed text-bege/75">{HORARIOS.presencialNota}</p>
                </div>
                <div>
                  <h3 className="flex items-center gap-2 font-serif text-xl font-semibold text-areia">
                    <Monitor className="h-4 w-4 text-[#e7c2a4]" /> Atendimento online
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-bege/85">{HORARIOS.online}</p>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-bege/15 pt-5 text-sm">
                <a href={TELEFONE_FIXO_LINK} className="flex items-center gap-2 hover:text-areia">
                  <Phone className="h-4 w-4 text-[#e7c2a4]" /> {TELEFONE_FIXO}
                </a>
                <a href={linkWhatsApp()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-areia">
                  <WhatsAppIcon className="h-4 w-4 text-[#e7c2a4]" /> {WHATSAPP_EXIBICAO}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
