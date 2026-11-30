import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Clínica Neoreichiana · Psicoterapia Corporal em Franca/SP e Online",
  description:
    "Desde 1994 cuidando do ser humano em sua totalidade. Psicoterapia Corporal Neoreichiana para adultos, adolescentes, casais, famílias e idosos. Atendimento presencial em Franca/SP e online.",
  keywords: [
    "psicoterapia corporal",
    "neoreichiana",
    "psicólogo Franca",
    "análise bioenergética",
    "biossíntese",
    "terapia de casal Franca",
    "terapia online",
  ],
  icons: { icon: "/images/logo-simbolo.png" },
  openGraph: {
    title: "Clínica Neoreichiana · Corpo • Emoção • Consciência",
    description: "Aqui você pode ser como é. Um espaço de escuta, acolhimento e cuidado.",
    images: ["/images/consultorio.jpg"],
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF7F2",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
