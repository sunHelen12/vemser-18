import type { Metadata } from "next";
import VideoPlayer from "@/components/VideoPlayer";

export const metadata: Metadata = {
  title: "Estrutura do Next.js",
};

export default function NextJSPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-12">
      <h1 className="text-4xl font-bold text-foreground">Estrutura do Next.js</h1>
      <p className="mt-3 text-lg text-muted">App Router, Pages Router e componentes.</p>
      
      <section aria-labelledby="roteamento" className="mt-12">
        <h2 id="roteamento" className="text-2xl font-bold text-foreground">
          Roteamento: onde ficam as páginas
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <article className="rounded-xl border border-border bg-surface p-6">
            <h3 className="text-xl font-bold text-foreground">App Router</h3>
            <p className="mt-2 text-muted">
              O App Router é o sistema de roteamento do Next.js baseado na pasta{" "}
              <code className="font-mono text-foreground">app/</code>. Cada pasta define um segmento da URL, e o arquivo{" "}
              <code className="font-mono text-foreground">page.tsx</code> torna a rota acessível. Arquivos especiais, como o{" "}
              <code className="font-mono text-foreground">layout.tsx</code>, permitem compartilhar a interface entre páginas,
              preservando o estado durante a navegação.
            </p>
          </article>
          <article className="rounded-xl border border-border bg-surface p-6">
            <h3 className="text-xl font-bold text-foreground">Pages Router</h3>
            <p className="mt-2 text-muted">
              O Pages Router é o modelo de roteamento anterior do Next.js, organizado na pasta{" "}
              <code className="font-mono text-foreground">pages/</code>. Nele, cada arquivo corresponde a uma rota: o arquivo{" "}
              <code className="font-mono text-foreground">pages/sobre.tsx</code>, por exemplo, gera a rota{" "}
              <code className="font-mono text-foreground">/sobre</code>. O modelo continua funcionando, mas o App Router é o
              modelo mais recente do framework.
            </p>
          </article>
        </div>
      </section>

      <section aria-labelledby="componentes" className="mt-12">
        <h2 id="componentes" className="text-2xl font-bold text-foreground">
          Componentes: onde o código roda
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <article className="rounded-xl border border-border bg-surface p-6">
            <h3 className="text-xl font-bold text-foreground">Server Components</h3>
            <p className="mt-2 text-muted">
              No App Router, layouts e páginas são Server Components por padrão. Eles são
              renderizados no servidor, o que permite buscar dados próximo à fonte, usar chaves
              de API sem expô-las e reduzir a quantidade de JavaScript enviada ao navegador.
            </p>
          </article>
          <article className="rounded-xl border border-border bg-surface p-6">
            <h3 className="text-xl font-bold text-foreground">Client Components</h3>
            <p className="mt-2 text-muted">
              Client Components são declarados com a diretiva{" "}
              <code className="font-mono text-foreground">&apos;use client&apos;</code> no início do arquivo. São indicados quando
              a interface precisa de estado, de eventos como <code className="font-mono text-foreground">onClick</code>, de efeitos
              como <code className="font-mono text-foreground">useEffect</code> ou de APIs exclusivas do navegador, como{" "}
              <code className="font-mono text-foreground">localStorage</code>. Neste site, o player de vídeo é um Client Component,
              pois precisa reagir ao clique.
            </p>
          </article>
        </div>
      </section>

      <section aria-labelledby="video" className="mt-12">
        <h2 id="video" className="text-2xl font-bold text-foreground">
          Revise com o vídeo didático
        </h2>
        <div className="mt-6">
          <VideoPlayer 
            videoId="jl2T-G2RPlU"
            titulo="Next.js App Router explicado com analogias"
            capa="/capas/nextjs.webp"
          />
        </div>
      </section>
    </main>
  );
}