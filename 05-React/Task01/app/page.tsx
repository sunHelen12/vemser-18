import Image from "next/image";
import Link from "next/link";
import TopicCard from "@/components/TopicCard";
import Tuxinho from "@/components/Tuxinho";

// Função padrão para o Next usar e montar a página
export default function Home() {
  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-12">
      <section className="grid item-center gap-10 md:grid-cols-2">
        <div>
          <span className="inline-block rounded-full border border-accent px-4 py-1 text-sm font-bold text-accent">
            Guia de React e Next.js
          </span>
          <h1 className="mt-6 text-5xl font-bold leading-tight text-foreground md:text-6xl">
            Aprenda Next.js com o <span className="text-accent">Tuxinho</span>
          </h1>
          <p className="mt-6 text-lg text-muted">
            Transpilação, React com Vite e a estrutura do Next.js, explicando
            com analogias do dia a dia.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/transpilacao"
              className="rounded-lg bg-accent px-6 py-3 font-bold text-background hover:opacity-90"
            >
              Começar agora
            </Link>
            <a
              href="#temas"
              className="rounded-lg border border-muted px-6 py-3 font-bold text-foreground hover:border-accent"
            >
              Ver os temas
            </a>
          </div>
        </div>

        <div className="relative flex justify-center">
          <div
            className="absolute inset-10 rounded-full bg-accent/20 blur-3xl"
            aria-hidden="true"
          />
          <Image
            src="/tuxinho/acenando.webp"
            alt="Tuxinho, um pinguim de óculos e moletom preto, acenando"
            width={420}
            height={420}
            loading="eager"
            className="relative motion-safe:animate-flutuar"
          />
        </div>
      </section>
      <div className="mt-16">
        <Tuxinho
          falas={[
            {
              pose: "acenando",
              texto:
                "Oi! Eu sou o Tuxinho. Pensa neste site como um mapa do tesouro: cada card é uma ilha com um assunto. Escolhe uma e bora navegar!",
            },
            {
              pose: "joinha",
              texto:
                "Não precisa decorar nada. Aqui a gente aprende igual pinguim aprende a nadar: entrando na água aos pouquinhos.",
            },
          ]}
        />
      </div>
      <section
        id="temas"
        aria-labelledby="temas-titulo"
        className="mt-20 scroll-mt-24"
      >
        <h2 id="temas-titulo" className="text-3xl font-bold text-foreground">
          Escolha um tema
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <TopicCard
            titulo="Transpilação"
            descricao="Como o TypeScript vira o JavaScript que o navegador entende."
            href="/transpilacao"
            capa="/capas/transpilacao.webp"
          />
          <TopicCard
            titulo="React + Vite"
            descricao="React DOM, Vite e React Router, a base do React puro."
            href="/react-vite"
            capa="/capas/react-vite.webp"
          />
          <TopicCard
            titulo="Next.js"
            descricao="App Router, Pages Router, Server e Client Components."
            href="/nextjs"
            capa="/capas/nextjs.webp"
          />
        </div>
      </section>
    </main>
  );
}
