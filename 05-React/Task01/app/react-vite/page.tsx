import type { Metadata } from "next";
import InfoCard from "@/components/InfoCard";
import Tuxinho from "@/components/Tuxinho";
import VideoPlayer from "@/components/VideoPlayer";

export const metadata: Metadata = {
  title: "React + Vite",
};

const codigoMain = `import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);`;

const codigoApp = `import { Routes, Route, Link } from "react-router";
import Inicio from "./paginas/Inicio";
import Sobre from "./paginas/Sobre";

export default function App() {
  return (
    <>
      <nav>
        <Link to="/">Início</Link>
        <Link to="/sobre">Sobre</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/sobre" element={<Sobre />} />
      </Routes>
    </>
  );
}`;

const estiloCodigo = "font-mono text-foreground";
const estiloBloco =
  "overflow-x-auto rounded-xl border border-border bg-surface p-4 text-sm";

export default function ReactVitePage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-12">
      <h1 className="text-4xl font-bold text-foreground">React + Vite</h1>
      <p className="mt-3 text-lg text-muted">
        React DOM, Vite e React Router: a base de um projeto React sem framework.
      </p>

      <div className="mt-8">
        <Tuxinho
          falas={[
            {
              pose: "explicando",
              texto:
                "O React é o chef que decide como o prato fica. O React DOM é o garçom que leva o prato até a mesa, que é a página no navegador.",
            },
            {
              pose: "explicando",
              texto:
                "O Vite é o micro-ondas turbinado do desenvolvimento: você salva o arquivo e a página já aparece quentinha, sem esperar.",
            },
            {
              pose: "joinha",
              texto:
                "Sem o React Router, o site é uma casa de um cômodo só. Ele é o porteiro que lê o endereço e abre a porta certa, sem recarregar o prédio inteiro.",
            },
            {
              pose: "comemorando",
              texto:
                "No React com Vite, você monta a casa e escolhe cada móvel. No Next, a casa já vem com vários cômodos prontos. Nenhum é melhor: depende do que você quer construir!",
            },
          ]}
        />
      </div>
      <section aria-labelledby="react-dom" className="mt-12">
        <h2 id="react-dom" className="text-2xl font-bold text-foreground">
          React e React DOM
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <InfoCard titulo="React">
            Biblioteca para construir interfaces a partir de componentes. O React
            descreve o que deve aparecer na tela, sem depender de um ambiente
            específico: a mesma ideia é usada no navegador e em aplicativos móveis.
          </InfoCard>
          <InfoCard titulo="React DOM">
            Pacote que leva a descrição feita pelo React para o navegador. A função{" "}
            <code className={estiloCodigo}>createRoot</code> cria uma raiz dentro de
            um elemento do HTML, e a partir daí o React passa a controlar tudo o que
            aparece dentro dele. Um aplicativo feito inteiramente com React costuma
            ter um único <code className={estiloCodigo}>createRoot</code>.
          </InfoCard>
        </div>
      </section>

      <section aria-labelledby="vite" className="mt-12">
        <h2 id="vite" className="text-2xl font-bold text-foreground">
          O Vite
        </h2>
        <p className="mt-3 max-w-3xl text-muted">
          O Vite é uma ferramenta de build para projetos web modernos. Ele não é um
          framework: não traz rotas nem regras de pastas, apenas prepara e entrega o
          código. Em um projeto Vite, o ponto de partida é o{" "}
          <code className={estiloCodigo}>index.html</code>, na raiz do projeto.
        </p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <InfoCard titulo="Servidor de desenvolvimento">
            Acionado pelo <code className={estiloCodigo}>npm run dev</code>. Serve o
            projeto no navegador e atualiza a página a cada arquivo salvo, com o Hot
            Module Replacement (HMR).
          </InfoCard>
          <InfoCard titulo="Comando de build">
            Acionado pelo <code className={estiloCodigo}>npm run build</code>.
            Empacota o código e gera arquivos estáticos otimizados para produção.
          </InfoCard>
        </div>
      </section>

      <section aria-labelledby="router" className="mt-12">
        <h2 id="router" className="text-2xl font-bold text-foreground">
          React Router
        </h2>
        <p className="mt-3 max-w-3xl text-muted">
          Um projeto React com Vite é uma SPA: o navegador carrega um único{" "}
          <code className={estiloCodigo}>index.html</code>, e o React troca o
          conteúdo sem recarregar a página. Como o React não lida com endereços, as
          rotas vêm de uma biblioteca à parte, e a mais utilizada é o React Router.
        </p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <InfoCard titulo="Versão">
            A versão principal atual é a v8, lançada em junho de 2026. O pacote se
            chama <code className={estiloCodigo}>react-router</code>; o antigo{" "}
            <code className={estiloCodigo}>react-router-dom</code> foi removido no v8.
          </InfoCard>
          <InfoCard titulo="Fabricante">
            Criado por Ryan Florence e Michael Jackson, os autores do Remix. O time do
            Remix foi adquirido pela Shopify em 2022, e o projeto segue open source,
            mantido pela Shopify com a comunidade.
          </InfoCard>
          <InfoCard titulo="Modo declarativo">
            O uso mais simples: o componente{" "}
            <code className={estiloCodigo}>BrowserRouter</code> liga cada URL a um
            componente, e o <code className={estiloCodigo}>Link</code> navega entre
            elas sem recarregar a página.
          </InfoCard>
          <InfoCard titulo="Modos de dados e framework">
            Os modos se somam. O modo de dados acrescenta carregamento de dados com{" "}
            <code className={estiloCodigo}>loader</code> e{" "}
            <code className={estiloCodigo}>action</code>. O modo framework usa um
            plugin do Vite e oferece rotas com tipos e renderização no servidor.
          </InfoCard>
        </div>
      </section>

      <section aria-labelledby="aplicacao" className="mt-12">
        <h2 id="aplicacao" className="text-2xl font-bold text-foreground">
          Aplicação em um projeto Vite
        </h2>
        <p className="mt-3 max-w-3xl text-muted">
          Depois de instalar o pacote com{" "}
          <code className={estiloCodigo}>npm install react-router</code>, o{" "}
          <code className={estiloCodigo}>BrowserRouter</code> envolve o aplicativo e
          as rotas são declaradas no componente principal.
        </p>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <figure className="min-w-0">
            <figcaption className="mb-2 text-sm font-bold text-foreground">
              src/main.tsx
            </figcaption>
            <pre tabIndex={0} className={estiloBloco}>
              <code className={estiloCodigo}>{codigoMain}</code>
            </pre>
          </figure>
          <figure className="min-w-0">
            <figcaption className="mb-2 text-sm font-bold text-foreground">
              src/App.tsx
            </figcaption>
            <pre tabIndex={0} className={estiloBloco}>
              <code className={estiloCodigo}>{codigoApp}</code>
            </pre>
          </figure>
        </div>
      </section>

      <section aria-labelledby="video" className="mt-12">
        <h2 id="video" className="text-2xl font-bold text-foreground">
          Revise com o vídeo didático
        </h2>
        <div className="mt-6">
          <VideoPlayer
            videoId="GHQhDm6MwHE"
            titulo="React + Vite: DOM e Router"
            capa="/capas/react-vite.webp"
          />
        </div>
      </section>
    </main>
  );
}
