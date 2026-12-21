"use client";

import { useEffect, useState } from "react";

type Tema = "claro" | "escuro";

type Preferencias = {
  fonte: number;
  tema: Tema | null;
  pausado: boolean;
  cinza: boolean;
  contraste: boolean;
};

const PADRAO: Preferencias = {
  fonte: 100,
  tema: null,
  pausado: false,
  cinza: false,
  contraste: false,
};
const CHAVE = "tuxinho-acessibilidade";
const FONTE_MIN = 87.5;
const FONTE_MAX = 150;
const PASSO = 12.5;

const estiloBotao =
  "flex h-11 w-11 items-center justify-center rounded-full font-bold text-foreground hover:bg-background focus-visible:outline-2 focus-visible:outline-accent aria-pressed:bg-accent aria-pressed:text-background disabled:opacity-40";

export default function BarraAcessibilidade() {
  const [aberta, setAberta] = useState(false);
  // Lê as preferências salvas já na criação do estado 
  const [prefs, setPrefs] = useState<Preferencias>(() => {
    if (typeof window === "undefined") return PADRAO;
    try {
      const salvo = localStorage.getItem(CHAVE);
      return salvo ? { ...PADRAO, ...JSON.parse(salvo) } : PADRAO;
    } catch {
      return PADRAO;
    }
  });

  // Aplica as preferências na página e salva
  useEffect(() => {
    const html = document.documentElement;
    html.style.fontSize = prefs.fonte === 100 ? "" : `${prefs.fonte}%`;
    if (prefs.tema) html.dataset.tema = prefs.tema;
    else delete html.dataset.tema;
    html.toggleAttribute("data-pausado", prefs.pausado);
    html.toggleAttribute("data-cinza", prefs.cinza);
    html.toggleAttribute("data-contraste", prefs.contraste);
    try {
      localStorage.setItem(CHAVE, JSON.stringify(prefs));
    } catch {}
  }, [prefs]);

  function mudarFonte(nova: number) {
    setPrefs({ ...prefs, fonte: Math.min(FONTE_MAX, Math.max(FONTE_MIN, nova)) });
  }

  function alternarTema() {
    const escuroAgora = prefs.tema
      ? prefs.tema === "escuro"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    setPrefs({ ...prefs, tema: escuroAgora ? "claro" : "escuro" });
  }

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-center gap-3">
      {aberta && (
        <div
          id="painel-acessibilidade"
          role="group"
          aria-label="Opções de acessibilidade"
          className="flex flex-col items-center gap-1 rounded-full border border-border bg-surface p-2 shadow-lg"
        >
          <button
            type="button"
            onClick={() => mudarFonte(prefs.fonte + PASSO)}
            disabled={prefs.fonte >= FONTE_MAX}
            aria-label="Aumentar o texto"
            title="Aumentar o texto"
            className={estiloBotao}
          >
            A<span className="text-xs">+</span>
          </button>
          <button
            type="button"
            onClick={() => mudarFonte(prefs.fonte - PASSO)}
            disabled={prefs.fonte <= FONTE_MIN}
            aria-label="Diminuir o texto"
            title="Diminuir o texto"
            className={estiloBotao}
          >
            A<span className="text-xs">-</span>
          </button>
          <button
            type="button"
            onClick={() => mudarFonte(100)}
            aria-label="Tamanho normal do texto"
            title="Tamanho normal do texto"
            className={estiloBotao}
          >
            A
          </button>

          <div className="my-1 h-px w-8 bg-border" aria-hidden="true" />

          <button
            type="button"
            onClick={alternarTema}
            aria-label="Alternar entre tema claro e escuro"
            title="Alternar entre tema claro e escuro"
            className={estiloBotao}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" aria-hidden="true">
              <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => setPrefs({ ...prefs, contraste: !prefs.contraste })}
            aria-pressed={prefs.contraste}
            aria-label="Alto contraste"
            title="Alto contraste"
            className={estiloBotao}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => setPrefs({ ...prefs, pausado: !prefs.pausado })}
            aria-pressed={prefs.pausado}
            aria-label="Pausar animações"
            title="Pausar animações"
            className={estiloBotao}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
              {prefs.pausado ? (
                <path d="M8 5v14l11-7z" />
              ) : (
                <path d="M7 5h3v14H7zM14 5h3v14h-3z" />
              )}
            </svg>
          </button>
          <button
            type="button"
            onClick={() => setPrefs({ ...prefs, cinza: !prefs.cinza })}
            aria-pressed={prefs.cinza}
            aria-label="Imagens em preto e branco"
            title="Imagens em preto e branco"
            className={estiloBotao}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="4" width="18" height="16" rx="2" />
              <circle cx="9" cy="10" r="2" />
              <path d="M21 16l-5-5-9 9" />
            </svg>
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={() => setAberta(!aberta)}
        aria-expanded={aberta}
        aria-controls="painel-acessibilidade"
        aria-label={aberta ? "Fechar opções de acessibilidade" : "Abrir opções de acessibilidade"}
        title="Acessibilidade"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-background shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="4" r="2" />
          <path d="M5 8l7 1 7-1" />
          <path d="M12 9v5" />
          <path d="M12 14l-3 7" />
          <path d="M12 14l3 7" />
        </svg>
      </button>
    </div>
  );
}
