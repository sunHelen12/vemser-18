<div align="center">

# 💿 Toca dos CDs

**A loja do CD clássico:** CDs de colecionador dos anos 80 e 90.

## 🌐 Site no ar: [toca-cds.vercel.app](https://toca-cds.vercel.app)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-663399?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

<a href="https://toca-cds.vercel.app">
  <img src="docs/tela-inicial.webp" alt="Abrir o site da Toca dos CDs (imagem da tela inicial, com o menu, o destaque principal e as ofertas)" width="100%">
</a>

</div>

Mini site de uma loja fictícia de CDs, feito com HTML, CSS e JavaScript puro como projeto de estudo. Tem catálogo, carrinho, busca de álbuns em uma API pública, player de música e recursos de acessibilidade.

## ✨ Funcionalidades

| Recurso | O que faz |
|---|---|
| 🃏 **Cards** | Destaques e catálogo, com filtros por década, raridades, baladas e rock de arena |
| 🔎 **Busca de álbuns** | Consulta a MusicBrainz com `fetch` e `async/await` e mostra as capas da Cover Art Archive |
| 🛒 **Carrinho e pedido** | Formulário com validação, máscaras e endereço preenchido pelo CEP |
| 💬 **WhatsApp** | Abre uma conversa com os CDs do carrinho já na mensagem |
| 🎧 **Player** | Roxette, Madonna, Cyndi Lauper e Queen no player do Spotify |
| 🌓 **Alto contraste** | Troca as cores do site inteiro |
| 🔠 **Tamanho da fonte** | Botões `A-`, `A` e `A+`, de 75% a 150% |
| 📱 **Responsividade** | Do celular, com menu ☰, até telas grandes |

## 📸 Telas

### API funcionando

A busca consulta a MusicBrainz e traz as capas da Cover Art Archive:

<img src="docs/busca-roxette.webp" alt="Busca por Roxette no site, com 11 álbuns encontrados e suas capas" width="100%">

<p align="center">
  <img src="docs/busca-freddie-mercury.webp" alt="Resultado da busca por Freddie Mercury, com os álbuns Mr. Bad Guy e Barcelona" width="60%">
</p>

### Catálogo

<img src="docs/catalogo.webp" alt="Catálogo com seis CDs em cards, cada um com capa, preço e botão de comprar" width="100%">

### No celular

<p align="center">
  <img src="docs/celular-inicio.webp" alt="Página inicial no celular" width="30%">
  <img src="docs/celular-menu.webp" alt="Menu aberto no celular" width="30%">
  <img src="docs/celular-contraste.webp" alt="Card do catálogo em alto contraste no celular" width="30%">
</p>

## ♿ Acessibilidade e desempenho

- Link para pular direto ao conteúdo, foco visível e uso pelo teclado
- Informações para leitor de tela com `aria-label`, `aria-live` e `aria-pressed`
- Menos animação para quem ativa essa preferência no sistema
- O player do Spotify só carrega no clique, para não gravar cookies antes
- Capas em WebP, carregadas quando aparecem na tela
- Nota 100 em acessibilidade e SEO no Lighthouse

## 🚀 Como rodar

1. Baixe ou clone o projeto.
2. Abra a pasta no VS Code.
3. Clique em **Go Live** (extensão Live Server).

A busca de álbuns, o CEP e o player precisam de internet.

## 📁 Organização

| Caminho | Conteúdo |
|---|---|
| `index.html` | Estrutura da página |
| `css/style.css` | Visual, alto contraste e responsividade |
| `js/script.js` | Cards, busca, carrinho, formulário e botões |
| `img/` | Logo, ilustrações e capas |
| `docs/` | Imagens deste README |

## 🔌 APIs e créditos

- [MusicBrainz](https://musicbrainz.org/doc/MusicBrainz_API): dados dos álbuns da busca
- [Cover Art Archive](https://coverartarchive.org/): capas dos álbuns da busca
- [ViaCEP](https://viacep.com.br/): endereço a partir do CEP
- [Spotify](https://developer.spotify.com/documentation/embeds): player de música
- Capas dos CDs da vitrine geradas com o Gemini

> **Aviso:** a loja, as bandas da vitrine e o número de WhatsApp são fictícios, e nenhuma venda é feita. Para trocar o número, mude o `href` do link do WhatsApp no `index.html`.

## 👩‍💻 Autora

Feito por **Helen**.
