import Image from "next/image";
import { fontes } from "@/lib/fontes";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid gap-10 sm:grid-cols-[2fr_1fr_1fr]">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <Image
                src="/tuxinho/avatar.webp"
                alt="Avatar do Pinguim Tuxinho"
                width={48}
                height={48}
                className="rounded-full bg-background"
              />
              <span className="text-xl font-bold text-foreground">
                TuxinhoDev
              </span>
            </div>
            <p className="max-w-xs text-sm text-muted">
              Transpilação, React e Next.js explicados com calma, um degrau por
              vez.
            </p>
            <p className="max-w-xs text-xs text-muted">
              Os vídeos das aulas foram criados com o NotebookLM, do Google, para
              fins didáticos, e estão hospedados no YouTube.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-bold text-foreground">Fontes</h2>
            <ul className="mt-3 flex flex-col gap-2 text-sm">
              {fontes.map((fonte) => (
                <li key={fonte.href}>
                  <a
                    href={fonte.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted hover:text-accent"
                  >
                    {fonte.label}
                    <span className="sr-only"> (abre em nova aba)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold text-foreground">Projeto</h2>
            <ul className="mt-3 flex flex-col gap-2 text-sm text-muted">
              <li>
                <a
                  href="https://github.com/sunHelen12/vemser-18/tree/main/05-React/Task01"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent"
                >
                  Código no GitHub
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              </li>
              <li>Vem Ser 18 · DBC</li>             
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 sm:pr-20 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 TuxinhoDev. Feito por Helen.</p>
          <a
            href="#"
            className="text-accent underline underline-offset-4 hover:no-underline"
          >
            Voltar ao topo
          </a>
        </div>
      </div>
    </footer>
  );
}
