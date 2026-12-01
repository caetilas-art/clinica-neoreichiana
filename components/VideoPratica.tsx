"use client";

import { useState } from "react";
import { urlPexels, type VideoLivre } from "@/data/praticas";

/** Vídeo mudo em loop. Tenta o arquivo local, depois o Pexels; se nada carregar, mostra uma animação de respiração. */
export default function VideoPratica({ video, rotulo }: { video: VideoLivre; rotulo: string }) {
  const [falhou, setFalhou] = useState(false);

  return (
    <div className="relative aspect-video overflow-hidden rounded-3xl bg-terra">
      {!falhou ? (
        <video
          key={video.pexelsId}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster="/images/poster-video.svg"
          aria-label={`Vídeo demonstrativo: ${video.descricao}`}
          className="h-full w-full object-cover"
        >
          <source src={`/videos/${video.arquivoLocal}`} type="video/mp4" />
          <source src={urlPexels(video.pexelsId)} type="video/mp4" onError={() => setFalhou(true)} />
        </video>
      ) : (
        <div className="grid h-full w-full place-items-center bg-gradient-to-br from-terra to-argila-escura text-center text-bege">
          <div>
            <div className="relative mx-auto grid h-28 w-28 place-items-center">
              <span className="absolute inset-0 animate-respirar rounded-full bg-[#e7c2a4]/30" />
              <span className="absolute inset-5 animate-respirar rounded-full bg-[#e7c2a4]/40 [animation-delay:400ms]" />
              <span className="relative h-9 w-9 rounded-full bg-[#e7c2a4]" />
            </div>
            <p className="mt-4 font-serif text-xl italic">{rotulo}</p>
            <p className="text-xs text-bege/70">acompanhe o ritmo: inspire quando crescer, solte quando diminuir</p>
          </div>
        </div>
      )}
      <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-terra/70 px-3 py-1 text-[11px] text-bege backdrop-blur">
        {falhou ? "Prática guiada" : "Vídeo demonstrativo · Pexels"}
      </span>
    </div>
  );
}
