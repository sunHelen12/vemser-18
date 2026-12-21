# TuxinhoDev

Mini site educativo em **Next.js**, feito para a Task01 do módulo de React do **Vem Ser 18 (DBC)**. O site explica três temas com a ajuda do **Tuxinho**, um pinguim de óculos que guia a pessoa com analogias do dia a dia:

- **Transpilação:** como o TypeScript vira o JavaScript que o navegador entende.
- **React + Vite:** React DOM, Vite e React Router.
- **Next.js:** App Router, Pages Router, Server Components e Client Components.

> ### 🐧 [Acesse o site no ar: tuxinho-dev.vercel.app](https://tuxinho-dev.vercel.app)
>
> | Página | Link |
> | --- | --- |
> | Início | [tuxinho-dev.vercel.app](https://tuxinho-dev.vercel.app) |
> | Transpilação | [/transpilacao](https://tuxinho-dev.vercel.app/transpilacao) |
> | React + Vite | [/react-vite](https://tuxinho-dev.vercel.app/react-vite) |
> | Next.js | [/nextjs](https://tuxinho-dev.vercel.app/nextjs) |

![Página inicial do TuxinhoDev, com o título "Aprenda Next.js com o Tuxinho" e o pinguim acenando](docs/imagens/inicio.png)

## Sumário

- [Demonstração](#demonstração)
- [Requisitos da atividade](#requisitos-da-atividade)
- [Recursos de acessibilidade](#recursos-de-acessibilidade)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Como rodar o projeto](#como-rodar-o-projeto)
- [Fontes e uso de inteligência artificial](#fontes-e-uso-de-inteligência-artificial)

## Demonstração

![Demonstração da navegação pelo site: menu, card de dica do Tuxinho, vídeo e barra de acessibilidade](docs/imagens/demonstracao.gif)

| Página inicial | Página de tema |
| --- | --- |
| ![Página inicial com o hero e os cards de temas](docs/imagens/inicio.png) | ![Página Estrutura do Next.js com os cards de conteúdo](docs/imagens/nextjs.png) |

| Tema claro | Celular |
| --- | --- |
| ![Site no tema claro](docs/imagens/tema-claro.png) | ![Site em tela de celular com o menu aberto](docs/imagens/celular.png) |

## Requisitos da atividade

### Conteúdo pesquisado

| Tema pedido | Onde está no site |
| --- | --- |
| Transpilação do TypeScript para o JavaScript | página `/transpilacao`: o que é transpilar, tipos apagados com exemplo de código, verificação de tipos e as ferramentas (tsc, SWC, Oxc Transformer e Babel) |
| Estrutura do React puro em Vite: React DOM | página `/react-vite`: React, React DOM e o `createRoot`, e as duas partes do Vite |
| React Router: versão, aplicação e fabricante | página `/react-vite`: versão v8, exemplo de uso no modo declarativo e o fabricante (time do Remix, hoje na Shopify) |
| Estrutura do Next.js: App Router e Pages Router | página `/nextjs`: como cada um organiza as rotas |
| Server Component e Client Component | página `/nextjs`: quando usar cada um e a diretiva `'use client'` |

Cada página de tema também tem um vídeo didático e um card de dicas do Tuxinho.

### Requisitos técnicos

| Requisito | Como foi atendido |
| --- | --- |
| Componentes Header e Footer (mínimo) | `components/Header.tsx` e `components/Footer.tsx`, renderizados uma vez no `app/layout.tsx` e presentes em todas as páginas |
| Componente `Link` | no menu (`MenuNav`), nos botões da página inicial e nos cards de tema (`TopicCard`) |
| Passagem de props | `InfoCard` (`titulo` e `children`), `TopicCard` (`titulo`, `descricao`, `href`, `capa`), `Tuxinho` (`falas`) e `VideoPlayer` (`videoId`, `titulo`, `capa`) |
| Mínimo de 4 rotas, incluindo a inicial | `/`, `/transpilacao`, `/react-vite` e `/nextjs` |
| App Router | todas as rotas ficam em `app/`, cada uma com o seu `page.tsx` |
| Estilização com Tailwind | Tailwind CSS 4, com as cores do site em variáveis no `app/globals.css` |
| Entrega em uma pasta React no mesmo nível da pasta HTML | o projeto fica em `05-React/Task01` |

### Server e Client Components no próprio site

O site usa na prática o que explica na página `/nextjs`. Por padrão, tudo é Server Component, e só as peças que precisam de clique ou de estado usam `'use client'`:

| Componente | Tipo | Por quê |
| --- | --- | --- |
| `Header`, `Footer`, `InfoCard`, `TopicCard` e as páginas | Server | só exibem conteúdo |
| `MenuNav` | Client | usa `usePathname` para marcar a página atual e `useState` para abrir o menu no celular |
| `Tuxinho` | Client | troca a fala e a pose a cada clique |
| `VideoPlayer` | Client | mostra a capa e só carrega o player do YouTube depois do clique |
| `BarraAcessibilidade` | Client | guarda as preferências da pessoa e as aplica na página |

## Recursos de acessibilidade

![Barra de acessibilidade aberta no canto inferior direito da tela](docs/imagens/acessibilidade.png)

### Barra de acessibilidade

Um botão azul fixo no canto inferior direito abre a barra. Ela acompanha a rolagem, e as escolhas ficam salvas no navegador, valendo em todas as páginas e nas próximas visitas.

| Botão | O que faz | Para quem ajuda |
| --- | --- | --- |
| **A+** e **A−** | aumentam ou diminuem todo o texto, de 87,5% até 150% | pessoas com baixa visão ou que leem melhor com letras maiores |
| **A** | volta o texto ao tamanho normal | todas as pessoas |
| **Tema claro e escuro** | alterna entre os dois temas, independente do tema do sistema | quem tem sensibilidade à luz ou lê melhor num dos temas |
| **Alto contraste** | fundo preto, texto branco, destaques em amarelo e links sempre sublinhados | pessoas com baixa visão ou daltonismo |
| **Pausar animações** | para todos os movimentos do site, inclusive o Tuxinho flutuando | pessoas que sentem tontura ou enjoo com movimento na tela, ou que se distraem com ele |
| **Preto e branco** | deixa imagens e vídeos em tons de cinza | pessoas sensíveis a cores fortes ou que preferem menos estímulo visual |

### Outros cuidados

- **Movimento reduzido do sistema:** as animações usam a variante `motion-safe:` do Tailwind e só rodam se a pessoa não pediu para reduzir o movimento no sistema operacional. A barra oferece o mesmo controle para quem não sabe configurar isso no sistema.
- **Contraste dos temas:** as combinações de texto e fundo dos temas claro e escuro passam no mínimo de 4,5:1 do WCAG AA.
- **Leitores de tela:** `lang="pt-BR"`, um único `h1` por página, títulos em ordem, regiões com `aria-labelledby`, `aria-current` no link da página atual, `aria-pressed` nos botões de ligar e desligar, `aria-live` nas falas do Tuxinho e `alt` em todas as imagens (vazio nas decorativas).
- **Teclado:** todos os controles são botões ou links de verdade, com contorno visível no foco (`focus-visible`).
- **Vídeos:** abrem com legendas em português ligadas e ficam depois do texto, então o conteúdo principal também está disponível por escrito.
- **Links externos:** abrem em nova aba e avisam isso ao leitor de tela.
- **Tamanho dos botões:** os botões da barra têm 44 × 44 px, o mínimo recomendado para toque.

## Estrutura do projeto

```
Task01/
├── app/                        → rotas (App Router)
│   ├── layout.tsx              → layout raiz: Header, Footer e barra de acessibilidade
│   ├── page.tsx                → /  (página inicial)
│   ├── globals.css             → Tailwind, cores dos temas, animações e acessibilidade
│   ├── transpilacao/page.tsx   → /transpilacao
│   ├── react-vite/page.tsx     → /react-vite
│   └── nextjs/page.tsx         → /nextjs
├── components/                 → peças reutilizáveis
│   ├── Header.tsx              → topo fixo com o logo e o menu
│   ├── MenuNav.tsx             → menu com link ativo e versão para celular
│   ├── Footer.tsx              → créditos, fontes e links do projeto
│   ├── InfoCard.tsx            → card de conteúdo das páginas de tema
│   ├── TopicCard.tsx           → card de tema da página inicial
│   ├── Tuxinho.tsx             → card de dicas com falas e poses
│   ├── VideoPlayer.tsx         → capa leve que carrega o vídeo no clique
│   └── BarraAcessibilidade.tsx → barra de acessibilidade
├── lib/
│   ├── links.ts                → links do menu
│   └── fontes.ts               → links das documentações no Footer
├── public/
│   ├── tuxinho/                → poses do Tuxinho (WebP com fundo transparente)
│   ├── capas/                  → capas dos vídeos
│   └── favicon.ico             → ícone da aba
└── docs/imagens/               → prints e GIF deste README
```

Os componentes ficam fora de `app/` de propósito: no App Router, só vira rota a pasta que tem um `page.tsx`, e assim `app/` guarda apenas as rotas.

## Como rodar o projeto

O site está publicado na Vercel em [tuxinho-dev.vercel.app](https://tuxinho-dev.vercel.app). Para rodar no seu computador, o requisito é o Node.js 20.9 ou mais recente.

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`. Para gerar e testar a versão de produção:

```bash
npm run build
npm run start
```

### Tecnologias

| Tecnologia | Versão |
| --- | --- |
| Next.js | 16.5.3 |
| React | 19.3.1 |
| TypeScript | 5 |
| Tailwind CSS | 4.3.3 |

## Fontes e uso de inteligência artificial

### Documentações utilizadas

**Next.js**
- [Project Structure](https://nextjs.org/docs/app/getting-started/project-structure)
- [Layouts and Pages](https://nextjs.org/docs/app/getting-started/layouts-and-pages)
- [Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)
- [Next.js Compiler](https://nextjs.org/docs/architecture/nextjs-compiler)
- [Preserving UI State](https://nextjs.org/docs/app/guides/preserving-ui-state)

**React e React Router**
- [createRoot](https://react.dev/reference/react-dom/client/createRoot)
- [React Router: Picking a Mode](https://reactrouter.com/start/modes)
- [React Router v8](https://remix.run/blog/react-router-v8)

**TypeScript e Vite**
- [TypeScript: The Basics](https://typescriptlang.org/docs/handbook/2/basic-types.html)
- [Vite: Getting Started](https://vite.dev/guide/)
- [Vite: Features](https://vite.dev/guide/features.html)

**Estilo**
- [Tailwind CSS](https://tailwindcss.com/docs)

### Vídeos criados com o NotebookLM

Os vídeos das três aulas foram gerados com o [NotebookLM](https://notebooklm.google.com), do Google, para fins didáticos. Para cada vídeo, o NotebookLM recebeu como fontes um resumo escrito do tema e as páginas oficiais da documentação listadas acima, com instruções de público, tom e ordem dos assuntos. Todos os vídeos foram assistidos e conferidos antes de entrar no site.

Os vídeos estão hospedados no YouTube como não listados:

| Aula | Vídeo |
| --- | --- |
| 1. Transpilação: como o TypeScript vira JavaScript | [assistir](https://youtu.be/mcG5jUO8Zjw) |
| 2. React + Vite: DOM e Router | [assistir](https://youtu.be/GHQhDm6MwHE) |
| 3. Next.js App Router explicado com analogias | [assistir](https://youtu.be/jl2T-G2RPlU) |

No site, os vídeos usam o player sem cookies do YouTube (`youtube-nocookie.com`) e só carregam depois do clique, para a página continuar leve.

### Imagens

As poses do Tuxinho foram geradas com o Gemini, a partir de um personagem criado para o projeto, e tiveram o fundo removido com o `rembg`.

## Autoria

Feito por Helen no Vem Ser 18, DBC.
