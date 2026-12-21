"use client";

import { useState } from "react";
import Image from "next/image";

type Pose = "acenando" | "joinha" | "explicando" | "comemorando";

type Fala = {
  pose: Pose;
  texto: string;
};

type TuxinhoProps = {
  falas: Fala[];
};

export default function Tuxinho({ falas }: TuxinhoProps) {
  const [indice, setIndice] = useState(0);
  const fala = falas[indice];
  const ultima = indice === falas.length - 1;

  function proxima() {
    setIndice(ultima ? 0 : indice + 1);
  }

  return (
    <aside
      aria-label="Dica do Tuxinho"
      className="flex flex-col items-center gap-6 rounded-xl border border-accent bg-surface p-6 sm:flex-row"
    >
      <Image
        src={`/tuxinho/${fala.pose}.webp`}
        alt=""
        width={120}
        height={120}
        className="shrink-0"
      />
      <div className="flex-1">
        <p className="text-sm font-bold uppercase tracking-wide text-accent">
          Dica do Tuxinho
        </p>
        <div aria-live="polite">
          <p
            key={indice}
            className="mt-2 text-lg text-foreground motion-safe:animate-aparecer"
          >
            {fala.texto}
          </p>
        </div>
        {falas.length > 1 && (
          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              onClick={proxima}
              className="rounded-lg border border-muted px-4 py-2 text-sm font-bold text-foreground hover:border-accent"
            >
              {ultima ? "Recomeçar" : "Próxima dica"}
            </button>
            <span className="text-sm text-muted">
              {indice + 1} de {falas.length}
            </span>
          </div>
        )}
      </div>
    </aside>
  );
}
