import Image from "next/image";

/** Logo vetorial da clínica. No rodapé escuro (claro), o símbolo fica em um medalhão areia para manter o contraste. */
export default function Logo({ claro = false }: { claro?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span
        className={`relative grid shrink-0 place-items-center ${
          claro ? "h-12 w-12 rounded-full bg-areia shadow-[0_0_0_4px_#faf7f21a]" : "h-11 w-11"
        }`}
      >
        <Image
          src="/images/logo.svg"
          alt=""
          width={44}
          height={44}
          unoptimized
          priority
          className={`object-contain ${claro ? "h-9 w-9" : "h-11 w-11"}`}
        />
      </span>
      <span className="leading-none">
        <span className={`block text-[10px] font-medium tracking-[0.35em] ${claro ? "text-bege/80" : "text-argila"}`}>CLÍNICA</span>
        <span className={`block font-serif text-[1.35rem] font-semibold tracking-wide ${claro ? "text-areia" : "text-terra"}`}>
          Neoreichiana
        </span>
      </span>
    </span>
  );
}
