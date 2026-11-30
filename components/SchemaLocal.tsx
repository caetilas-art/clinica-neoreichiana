import { equipe } from "@/data/equipe";
import { INSTAGRAM_URL, SITE_URL } from "@/lib/site";

/** Dados estruturados de SEO local (MedicalClinic / LocalBusiness) */
export default function SchemaLocal() {
  const schema = {
    "@context": "https://schema.org",
    "@type": ["MedicalClinic", "LocalBusiness"],
    name: "Clínica Neoreichiana",
    alternateName: "Clínica Neoreichiana · Corpo • Emoção • Consciência",
    description:
      "Psicoterapia Corporal Neoreichiana em Franca/SP e online desde 1994. Atendimento para adultos, adolescentes, casais, famílias e idosos, além de grupos terapêuticos e grupos de movimento.",
    foundingDate: "1994",
    url: SITE_URL,
    image: [`${SITE_URL}/images/og-logo.png`, `${SITE_URL}/images/consultorio.jpg`],
    logo: `${SITE_URL}/images/logo-hd.png`,
    telephone: "+55-16-3724-1233",
    contactPoint: [
      { "@type": "ContactPoint", telephone: "+55-16-3724-1233", contactType: "customer service", areaServed: "BR", availableLanguage: "Portuguese" },
      { "@type": "ContactPoint", telephone: "+55-16-98855-6576", contactType: "reservations", contactOption: "WhatsApp", areaServed: "BR", availableLanguage: "Portuguese" },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "R. Profa. Amália Pimentel, 2720 - São José",
      addressLocality: "Franca",
      addressRegion: "SP",
      postalCode: "14403-440",
      addressCountry: "BR",
    },
    openingHours: "Mo-Fr 08:00-19:00",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "19:00",
      },
    ],
    areaServed: [{ "@type": "City", name: "Franca" }, { "@type": "Country", name: "Brasil" }],
    availableService: [
      "Psicoterapia Corporal Neoreichiana",
      "Análise Bioenergética",
      "Biossíntese",
      "Terapia de Casal e Familiar",
      "Grupos Terapêuticos",
      "Grupos de Movimento",
      "Terapia Online",
    ].map((name) => ({ "@type": "MedicalTherapy", name })),
    employee: equipe.map((p) => ({ "@type": "Person", name: p.nome, jobTitle: p.titulo })),
    sameAs: [INSTAGRAM_URL],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}
