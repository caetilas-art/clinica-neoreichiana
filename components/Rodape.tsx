import { Phone } from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "./Icones";
import Logo from "./Logo";
import { ENDERECO, INSTAGRAM_URL, NAV, TELEFONE_FIXO, TELEFONE_FIXO_LINK, WHATSAPP_EXIBICAO, linkWhatsApp } from "@/lib/site";

export default function Rodape() {
  return (
    <footer className="bg-terra text-bege">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <Logo claro />
          <p className="mt-5 text-xs tracking-[0.35em] text-bege/70">CORPO • EMOÇÃO • CONSCIÊNCIA</p>
          <p className="mt-5 max-w-sm font-serif text-xl leading-snug text-areia/90 italic">
            Você não precisa dar conta de tudo para merecer cuidado.
          </p>
        </div>
        <nav aria-label="Rodapé">
          <p className="text-xs font-semibold tracking-[0.25em] text-bege/60">NAVEGUE</p>
          <ul className="mt-4 space-y-2">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="text-bege/85 transition-colors hover:text-areia">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-xs font-semibold tracking-[0.25em] text-bege/60">CONTATO</p>
          <ul className="mt-4 space-y-3 text-bege/85">
            <li>
              <a href={linkWhatsApp()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-areia">
                <WhatsAppIcon className="h-4 w-4" /> {WHATSAPP_EXIBICAO} <span className="text-xs text-bege/55">(WhatsApp)</span>
              </a>
            </li>
            <li>
              <a href={TELEFONE_FIXO_LINK} className="flex items-center gap-2 hover:text-areia">
                <Phone className="h-4 w-4" /> {TELEFONE_FIXO} <span className="text-xs text-bege/55">(fixo)</span>
              </a>
            </li>
            <li>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-areia">
                <InstagramIcon className="h-4 w-4" /> @clinicaneoreichiana
              </a>
            </li>
            <li className="text-sm leading-relaxed text-bege/70">
              {ENDERECO.linha1}
              <br />
              {ENDERECO.linha2}
            </li>
            <li className="text-sm leading-relaxed text-bege/70">
              <span className="font-semibold text-bege/85">Presencial:</span> seg. a sex., 08h às 19h
              <br />
              <span className="font-semibold text-bege/85">Online:</span> Brasil e exterior
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-bege/10">
        <p className="mx-auto max-w-7xl px-5 py-6 text-xs text-bege/55 lg:px-8">
          © {new Date().getFullYear()} Clínica Neoreichiana · Franca/SP · Desde 1994. Este site não substitui atendimento
          psicológico ou médico. Em crise, ligue 188 (CVV).
        </p>
      </div>
    </footer>
  );
}
