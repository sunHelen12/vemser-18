import type { Metadata } from "next";
import InfoCard from "@/components/InfoCard";
import Tuxinho from "@/components/Tuxinho";
import VideoPlayer from "@/components/VideoPlayer";

export const metadata: Metadata = {
  title: "Estrutura do Next.js",
};

export default function NextJSPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-12">
      <h1 className="text-4xl font-bold text-foreground">Estrutura do Next.js</h1>
      <p className="mt-3 text-lg text-muted">App Router, Pages Router e componentes.</p>

      <div className="mt-8">
        <Tuxinho
          falas={[
            {
              pose: "explicando",
              texto:
                "No App Router, as pastas são o mapa do site. Criou a pasta sobre com um page.tsx dentro? Pronto, nasceu a rota /sobre.",
            },
            {
              pose: "explicando",
              texto:
                "Server Component é o prato que já chega pronto da cozinha. Client Component é o fondue: termina de ser preparado na sua mesa, porque precisa de você mexendo.",
            },
            {
              pose: "joinha",
              texto:
                "No App Router, tudo nasce Server Component. Só vira Client quando você escreve 'use client' no topo do arquivo, tipo pedir para trazer o fogareiro para a mesa.",
            },
            {
              pose: "comemorando",
              texto:
                "O Pages Router é o prédio antigo, na pasta pages. Ainda funciona e muita gente mora lá, mas os projetos novos se mudam para o App Router.",
            },
          ]}
        />
      </div>
      
      <section aria-labelledby="roteamento" className="mt-12">
        <h2 id="roteamento" className="text-2xl font-bold text-foreground">
          Roteamento: onde ficam as páginas
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <InfoCard titulo="App Router">
            O App Router é o sistema de roteamento do Next.js baseado na pasta{" "}
            <code className="font-mono text-foreground">app/</code>. Cada pasta define um segmento da URL, e o arquivo{" "}
            <code className="font-mono text-foreground">page.tsx</code> torna a rota acessível. Arquivos especiais, como o{" "}
            <code className="font-mono text-foreground">layout.tsx</code>, permitem compartilhar a interface entre páginas,
            preservando o estado durante a navegação.
          </InfoCard>
          <InfoCard titulo="Pages Router">
            O Pages Router é o modelo de roteamento anterior do Next.js, organizado na pasta{" "}
            <code className="font-mono text-foreground">pages/</code>. Nele, cada arquivo corresponde a uma rota: o arquivo{" "}
            <code className="font-mono text-foreground">pages/sobre.tsx</code>, por exemplo, gera a rota{" "}
            <code className="font-mono text-foreground">/sobre</code>. O modelo continua funcionando, mas o App Router é o
            modelo mais recente do framework.
          </InfoCard>
        </div>
      </section>

      <section aria-labelledby="componentes" className="mt-12">
        <h2 id="componentes" className="text-2xl font-bold text-foreground">
          Componentes: onde o código roda
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <InfoCard titulo="Server Components">
            No App Router, layouts e páginas são Server Components por padrão. Eles são
            renderizados no servidor, o que permite buscar dados próximo à fonte, usar chaves
            de API sem expô-las e reduzir a quantidade de JavaScript enviada ao navegador.
          </InfoCard>
          <InfoCard titulo="Client Components">
            Client Components são declarados com a diretiva{" "}
            <code className="font-mono text-foreground">&apos;use client&apos;</code> no início do arquivo. São indicados quando
            a interface precisa de estado, de eventos como <code className="font-mono text-foreground">onClick</code>, de efeitos
            como <code className="font-mono text-foreground">useEffect</code> ou de APIs exclusivas do navegador, como{" "}
            <code className="font-mono text-foreground">localStorage</code>. Neste site, o player de vídeo é um Client Component,
            pois precisa reagir ao clique.
          </InfoCard>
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