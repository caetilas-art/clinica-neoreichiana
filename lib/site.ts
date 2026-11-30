export const SITE_URL = "https://clinicaneoreichiana.realliving.website";
export const WHATSAPP_NUMERO = "5516988556576";
export const WHATSAPP_EXIBICAO = "(16) 98855-6576";
export const TELEFONE_FIXO = "(16) 3724-1233";
export const TELEFONE_FIXO_LINK = "tel:+551637241233";
export const HORARIOS = {
  presencial: "Segunda a sexta-feira, das 08h00 às 19h00",
  presencialNota: "Horários agendados conforme a disponibilidade de cada profissional.",
  online: "Para todo o Brasil e exterior, com flexibilidade de agenda.",
};
export const INSTAGRAM_URL = "https://instagram.com/clinicaneoreichiana";
export const INSTAGRAM_HANDLE = "@clinicaneoreichiana";
export const ENDERECO = {
  linha1: "R. Profa. Amália Pimentel, 2720",
  linha2: "São José · Franca/SP · CEP 14403-440",
  mapa: "https://www.google.com/maps/search/?api=1&query=R.+Profa.+Am%C3%A1lia+Pimentel,+2720+-+S%C3%A3o+Jos%C3%A9,+Franca+-+SP,+14403-440",
};

export function linkWhatsApp(mensagem = "Olá! Vim pelo site da Clínica Neoreichiana e gostaria de agendar uma sessão.") {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;
}

export const NAV = [
  { href: "#clinica", label: "A Clínica" },
  { href: "#abordagem", label: "Abordagem" },
  { href: "#escuta", label: "Espaço de Escuta" },
  { href: "#equipe", label: "Nossa Equipe" },
  { href: "#contato", label: "Contato" },
];
