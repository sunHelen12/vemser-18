import type { Metadata } from "next";
import InfoCard from "@/components/InfoCard";
import Tuxinho from "@/components/Tuxinho";
import VideoPlayer from "@/components/VideoPlayer";

export const metadata: Metadata = {
  title: "Transpilação",
};

const codigoTs = `type Pinguim = { nome: string; idade: number };

const tuxinho: Pinguim = { nome: "Tuxinho", idade: 3 };

function soma(a: number, b: number): number {
  return a + b;
}`;

const codigoJs = `const tuxinho = { nome: "Tuxinho", idade: 3 };

function soma(a, b) {
  return a + b;
}`;

const estiloCodigo = "font-mono text-foreground";

export default function TranspilacaoPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-12">
      <h1 className="text-4xl font-bold text-foreground">Transpilação</h1>
      <p className="mt-3 text-lg text-muted">
        Como o TypeScript vira o JavaScript que o navegador entende.
      </p>

      <div className="mt-8">
        <Tuxinho
          falas={[
            {
              pose: "explicando",
              texto:
                "O navegador só fala JavaScript. O TypeScript é um amigo que fala a mesma língua, só que cheio de anotações de tipo. Transpilar é o tradutor que deixa os dois se entenderem.",
            },
            {
              pose: "explicando",
              texto:
                "Os tipos são como anotações a lápis no caderno: ajudam enquanto você estuda, mas somem quando você passa a limpo para entregar.",
            },
            {
              pose: "joinha",
              texto:
                "O TypeScript pega erro antes do código rodar. É tipo o corretor ortográfico avisando antes de você mandar a mensagem pro grupo errado.",
            },
            {
              pose: "comemorando",
              texto:
                "Compilar é traduzir de português para código de máquina. Transpilar é mais parecido com reescrever uma gíria numa forma que todo mundo entende: continua sendo JavaScript!",
            },
          ]}
        />
      </div>

      <section aria-labelledby="conceito" className="mt-12">
        <h2 id="conceito" className="text-2xl font-bold text-foreground">
          O que é transpilar
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <InfoCard titulo="Transpilação">
            Transpilar é traduzir um código-fonte para outro código-fonte de nível
            semelhante, como TypeScript para JavaScript. O resultado continua legível
            e pode ser executado pelo navegador.
          </InfoCard>
          <InfoCard titulo="Compilação">
            Compilar, no sentido tradicional, é traduzir o código para uma forma de
            nível mais baixo, como as instruções de máquina geradas por um compilador
            de C. Na prática, os termos se misturam: o próprio TypeScript chama o seu
            programa de compilador, o <code className={estiloCodigo}>tsc</code>.
          </InfoCard>
        </div>
      </section>

      <section aria-labelledby="tipos" className="mt-12">
        <h2 id="tipos" className="text-2xl font-bold text-foreground">
          Os tipos são apagados
        </h2>
        <p className="mt-3 max-w-3xl text-muted">
          O navegador executa apenas JavaScript. Na transpilação, as anotações de tipo
          são removidas, e a lógica do programa permanece a mesma: segundo a
          documentação do TypeScript, anotações de tipo nunca alteram o comportamento
          do programa em execução.
        </p>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <figure className="min-w-0">
            <figcaption className="mb-2 text-sm font-bold text-foreground">
              TypeScript: o que você escreve
            </figcaption>
            <pre
              tabIndex={0}
              className="overflow-x-auto rounded-xl border border-border bg-surface p-4 text-sm"
            >
              <code className={estiloCodigo}>{codigoTs}</code>
            </pre>
          </figure>
          <figure className="min-w-0">
            <figcaption className="mb-2 text-sm font-bold text-foreground">
              JavaScript: o que o navegador recebe
            </figcaption>
            <pre
              tabIndex={0}
              className="overflow-x-auto rounded-xl border border-border bg-surface p-4 text-sm"
            >
              <code className={estiloCodigo}>{codigoJs}</code>
            </pre>
          </figure>
        </div>
      </section>

      <section aria-labelledby="tarefas" className="mt-12">
        <h2 id="tarefas" className="text-2xl font-bold text-foreground">
          Verificar tipos e transpilar
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <InfoCard titulo="Verificação de tipos">
            Confere se cada valor corresponde ao tipo esperado e aponta erros. Exige
            conhecer o projeto inteiro e é feita pelo editor, pelo comando{" "}
            <code className={estiloCodigo}>tsc --noEmit</code> e, no Next.js, pelo{" "}
            <code className={estiloCodigo}>next build</code>, que falha quando há
            erros de tipo.
          </InfoCard>
          <InfoCard titulo="Transpilação">
            Remove os tipos e gera JavaScript, um arquivo de cada vez. Por isso é
            rápida, mas não detecta erros: um código com erro de tipo ainda pode ser
            executado.
          </InfoCard>
        </div>
      </section>

      <section aria-labelledby="ferramentas" className="mt-12">
        <h2 id="ferramentas" className="text-2xl font-bold text-foreground">
          As ferramentas
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <InfoCard titulo="tsc">
            O compilador oficial do TypeScript. Verifica tipos e também gera
            JavaScript; com a opção <code className={estiloCodigo}>--noEmit</code>,
            apenas verifica.
          </InfoCard>
          <InfoCard titulo="SWC">
            Base do compilador do Next.js, escrito em Rust. Transpila e minifica o
            código e, segundo a documentação, é 17 vezes mais rápido que o Babel.
          </InfoCard>
          <InfoCard titulo="Oxc Transformer">
            Transpilador usado pelo Vite atual. Apenas transpila, sem verificar
            tipos. Versões anteriores do Vite usavam o esbuild.
          </InfoCard>
          <InfoCard titulo="Babel">
            Transpilador clássico de JavaScript. O Next.js volta a utilizá-lo quando
            o projeto possui uma configuração própria do Babel.
          </InfoCard>
        </div>
      </section>

      <section aria-labelledby="video" className="mt-12">
        <h2 id="video" className="text-2xl font-bold text-foreground">
          Revise com o vídeo didático
        </h2>
        <div className="mt-6">
          <VideoPlayer
            videoId="mcG5jUO8Zjw"
            titulo="Transpilação: como o TypeScript vira JavaScript"
            capa="/capas/transpilacao.webp"
          />
        </div>
      </section>
    </main>
  );
}