import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Clinica from "@/components/Clinica";
import Abordagem from "@/components/Abordagem";
import EspacoEscuta from "@/components/EspacoEscuta";
import Equipe from "@/components/Equipe";
import Contato from "@/components/Contato";
import Rodape from "@/components/Rodape";
import WhatsAppFlutuante from "@/components/WhatsAppFlutuante";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Clinica />
        <Abordagem />
        <EspacoEscuta />
        <Equipe />
        <Contato />
      </main>
      <Rodape />
      <WhatsAppFlutuante />
    </>
  );
}
