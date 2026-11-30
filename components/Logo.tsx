import Image from "next/image";

export default function Logo({ claro = false }: { claro?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span className={`relative h-10 w-10 shrink-0 ${claro ? "brightness-0 invert" : ""}`}>
        <Image src="/images/logo-simbolo.png" alt="" fill sizes="40px" className="object-contain" priority />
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
