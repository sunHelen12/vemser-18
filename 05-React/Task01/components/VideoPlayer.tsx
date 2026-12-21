"use client";

import { useLayoutEffect, useState } from "react";
import Image from "next/image";

type VideoPlayerProps = {
  videoId: string;
  titulo: string;
  capa: string;
};

export default function VideoPlayer({
  videoId,
  titulo,
  capa,
}: VideoPlayerProps) {
  const [tocando, setTocando] = useState(false);

  // Ao sair da página, o Next esconde a rota em vez de desmontar.
  // A limpeza volta para a capa e remove o player, parando o som.
  useLayoutEffect(() => {
    return () => setTocando(false);
  }, []);

  const conteudo = tocando ? (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&cc_load_policy=1&cc_lang_pref=pt`}
        title={titulo}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        className="aspect-video w-full rounded-xl border border-border"
      />
  ) : (
    <button
      type="button"
      onClick={() => setTocando(true)}
      className="group relative block aspect-video w-full overflow-hidden rounded-xl border border-border focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      <Image
        src={capa}
        alt="Thumbnail do Vídeo com Título e o Pinguim Tuxinho."
        fill
        sizes="(min-width: 1152px) 1104px, 100vw"
        className="object-cover"
      />
      <span className="absolute inset-0 flex items-center justify-center bg-black/30 transition group-hover:bg-black/10">
        <span className="flex h-20 w-20 items-center justify-center rounded-full bg-accent text-background">
          <svg
            viewBox="0 0 24 24"
            className="ml-1 h-9 w-9"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      </span>
      <span className="sr-only">Assistir ao vídeo: {titulo}</span>
    </button>
  );

  return (
    <figure>
      {conteudo}
      <figcaption className="mt-3 text-sm text-muted">
        Vídeo criado com o NotebookLM, do Google, para fins didáticos. Hospedado no{" "}
        <a
          href={`https://youtu.be/${videoId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent underline underline-offset-4 hover:no-underline"
        >
          YouTube
          <span className="sr-only"> (abre em nova aba)</span>
        </a>
        .
      </figcaption>
    </figure>
  );
}