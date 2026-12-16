'use strict';

// CDs da loja
const cdsDaLoja = [
  { id: 'cd-1', banda: 'Neon Harbor', album: 'Midnight Signal', ano: 1988, preco: 49.9, estado: 'Como novo', raro: false, categoria: '', arquivo: 'midnight-signal' },
  { id: 'cd-2', banda: 'Pista 84', album: 'Flashback Nights', ano: 1984, preco: 42, estado: 'Bom', raro: false, categoria: '', arquivo: 'flashback-nights' },
  { id: 'cd-3', banda: 'Velvet Riot', album: 'Golden Hour Club', ano: 1986, preco: 52.9, estado: 'Lacrado', raro: true, categoria: '', arquivo: 'golden-hour-club' },
  { id: 'cd-4', banda: 'Candy Voltage', album: 'Confetti Heart', ano: 1991, preco: 44.9, estado: 'Como novo', raro: false, categoria: '', arquivo: 'confetti-heart' },
  { id: 'cd-5', banda: 'The Crimson Crown', album: 'Grand Finale', ano: 1989, preco: 89.9, estado: 'Lacrado', raro: true, categoria: 'arena', arquivo: 'grand-finale' },
  { id: 'cd-6', banda: 'Paper Moon Avenue', album: 'Letters in Rain', ano: 1993, preco: 59.9, estado: 'Como novo', raro: false, categoria: 'balada', arquivo: 'letters-in-rain' }
].map((cd) => ({ ...cd, capa: `img/capas/${cd.arquivo}.webp` }));

// Estado
let filtroAtual = 'todos';
let resultadosBusca = null; // null = acervo da loja
const carrinho = new Map(); // um de cada

// Elementos
const $ = (id) => document.getElementById(id);

const listaCds = $('lista-cds');
const statusVitrine = $('status-vitrine');
const btnAcervo = $('btn-acervo');
const formBusca = $('form-busca');
const campoBusca = $('campo-busca');
const btnBuscar = $('btn-buscar');
const formPedido = $('form-pedido');
const inputCep = $('cep');
const statusCep = $('status-cep');
const inputTelefone = $('telefone');
const feedback = $('feedback-formulario');

// Funções de apoio
function formatarPreco(preco) {
  if (preco === null) return 'Preço sob consulta';
  return preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

const esperar = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// textContent evita HTML vindo da API
function criar(tag, classe, texto) {
  const elemento = document.createElement(tag);
  if (classe) elemento.className = classe;
  if (texto !== undefined) elemento.textContent = texto;
  return elemento;
}

// Cards
function criarCapa(cd) {
  const img = criar('img');
  img.alt = `Capa do álbum ${cd.album}, de ${cd.banda}`;
  img.width = 500;
  img.height = 500;
  img.loading = 'lazy';
  img.addEventListener('error', () => { img.src = 'img/sem-capa.svg'; }, { once: true });
  img.src = cd.capa;
  return img;
}

function criarAcoes(cd) {
  const acoes = criar('div', 'acoes');

  const comprar = criar('button', 'btn-amarelo');
  comprar.type = 'button';
  comprar.dataset.comprar = cd.id;
  comprar.dataset.album = cd.album;
  comprar.dataset.rotulo = cd.preco === null ? 'Tenho interesse' : 'Comprar';
  acoes.append(comprar);
  return acoes;
}

function criarCardDestaque(cd) {
  const card = criar('article', 'card-destaque');
  const texto = criar('div');
  texto.append(
    criar('h3', '', cd.banda),
    criar('p', '', `${cd.album} · ${cd.ano}`),
    criar('p', '', `Estado: ${cd.estado}`),
    criar('p', 'preco', formatarPreco(cd.preco)),
    criarAcoes(cd)
  );
  card.append(criarCapa(cd), texto);
  return card;
}

function criarCard(cd) {
  const card = criar('article', 'card-cd');
  const corpo = criar('div', 'card-corpo');

  if (cd.estado) {
    corpo.append(criar('span', 'badge', cd.raro ? `Raro · ${cd.estado}` : cd.estado));
  }
  corpo.append(
    criar('h3', '', cd.album),
    criar('p', '', `${cd.banda} · ${cd.ano ?? 'ano não informado'}`),
    criar('p', 'preco', formatarPreco(cd.preco)),
    criarAcoes(cd)
  );
  card.append(criarCapa(cd), corpo);
  return card;
}

// Filtros
function filtrar(lista) {
  if (filtroAtual === 'todos') return lista;
  if (filtroAtual === 'raros') return lista.filter((cd) => cd.raro);
  if (filtroAtual === '1980' || filtroAtual === '1990') {
    const decada = Number(filtroAtual);
    return lista.filter((cd) => cd.ano >= decada && cd.ano < decada + 10);
  }
  return lista.filter((cd) => cd.categoria === filtroAtual);
}

function renderCatalogo(mensagem) {
  const visiveis = filtrar(resultadosBusca ?? cdsDaLoja);
  listaCds.replaceChildren(...visiveis.map(criarCard));
  btnAcervo.hidden = resultadosBusca === null;

  const quantidade = `${visiveis.length} ${visiveis.length === 1 ? 'CD' : 'CDs'}`;
  statusVitrine.textContent = mensagem ?? (visiveis.length
    ? `Exibindo ${quantidade}.`
    : 'Nenhum CD encontrado com esse filtro.');
  atualizarBotoes();
}

function aplicarFiltro(filtro) {
  filtroAtual = filtro;

  // Só existem no acervo da loja
  if (!['todos', '1980', '1990'].includes(filtro)) resultadosBusca = null;

  document.querySelectorAll('button[data-filtro]').forEach((botao) => {
    const ativo = botao.dataset.filtro === filtro;
    botao.classList.toggle('ativo', ativo);
    botao.setAttribute('aria-pressed', String(ativo));
  });
  renderCatalogo();
}

// Busca na MusicBrainz
async function buscarNaMusicBrainz(artista) {
  const consulta = `artist:"${artista.replace(/["\\]/g, ' ')}" AND primarytype:album`;
  const url = `https://musicbrainz.org/ws/2/release-group?query=${encodeURIComponent(consulta)}&fmt=json&limit=100`;

  // Tenta até 3 vezes
  for (let tentativa = 1; tentativa <= 3; tentativa++) {
    try {
      const resposta = await fetch(url);
      if (resposta.ok) return await resposta.json();
    } catch (erro) {
      console.warn('Falha na MusicBrainz:', erro);
    }
    if (tentativa < 3) {
      statusVitrine.textContent = 'A MusicBrainz está ocupada. Tentando de novo...';
      await esperar(1500 * tentativa);
    }
  }
  throw new Error('MusicBrainz indisponível');
}

function converterAlbum(album) {
  return {
    id: `mb-${album.id}`,
    banda: album['artist-credit']?.[0]?.name ?? 'Artista não informado',
    album: album.title,
    ano: Number((album['first-release-date'] ?? '').slice(0, 4)) || null,
    preco: null,
    estado: '',
    raro: false,
    categoria: '',
    capa: `https://coverartarchive.org/release-group/${album.id}/front-250`
  };
}

formBusca.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  const artista = campoBusca.value.trim();
  if (!artista) return;

  btnBuscar.disabled = true;
  statusVitrine.textContent = `Buscando álbuns de ${artista}...`;
  $('vitrine').scrollIntoView();

  try {
    const dados = await buscarNaMusicBrainz(artista);
    resultadosBusca = dados['release-groups']
      .filter((album) => !album['secondary-types']?.length) // tira coletâneas e ao vivo
      .map(converterAlbum)
      .sort((a, b) => (a.ano ?? 9999) - (b.ano ?? 9999))
      .slice(0, 24);

    aplicarFiltro('todos');
    renderCatalogo(resultadosBusca.length
      ? `${resultadosBusca.length} álbuns encontrados para "${artista}".`
      : `Nenhum álbum encontrado para "${artista}".`);
  } catch (erro) {
    console.error(erro);
    statusVitrine.textContent = 'Não foi possível consultar a MusicBrainz agora. Tente de novo em instantes.';
  } finally {
    btnBuscar.disabled = false;
  }
});

btnAcervo.addEventListener('click', () => {
  resultadosBusca = null;
  campoBusca.value = '';
  aplicarFiltro('todos');
});

// Carrinho
function alternarCarrinho(id) {
  if (carrinho.has(id)) {
    carrinho.delete(id);
  } else {
    const cd = [...cdsDaLoja, ...(resultadosBusca ?? [])].find((item) => item.id === id);
    if (!cd) return;
    carrinho.set(id, cd);
    $('erro-carrinho').textContent = '';
  }
  renderCarrinho();
  atualizarBotoes();
}

function renderCarrinho() {
  const itens = [...carrinho.values()];

  $('lista-carrinho').replaceChildren(...itens.map((cd) => {
    const item = criar('li');
    const remover = criar('button', '', 'Remover');
    remover.type = 'button';
    remover.dataset.remover = cd.id;
    remover.setAttribute('aria-label', `Remover ${cd.album} do carrinho`);
    item.append(
      criar('span', '', `${cd.banda} · ${cd.album}`),
      criar('span', '', formatarPreco(cd.preco)),
      remover
    );
    return item;
  }));

  const total = itens.reduce((soma, cd) => soma + (cd.preco ?? 0), 0);
  const semPreco = itens.filter((cd) => cd.preco === null).length;

  let texto = 'Seu carrinho está vazio.';
  if (itens.length) {
    texto = `Total: ${formatarPreco(total)}`;
    if (semPreco) texto += ` (mais ${semPreco} com preço sob consulta)`;
  }
  $('total-carrinho').textContent = texto;

  const quantidade = `${itens.length} ${itens.length === 1 ? 'CD' : 'CDs'}`;
  $('contador-carrinho').textContent = quantidade;
  $('btn-carrinho').setAttribute('aria-label', `Carrinho: ${quantidade}`);

  atualizarWhatsApp(itens, texto);
}

// A mensagem do WhatsApp leva os CDs do carrinho
function atualizarWhatsApp(itens, total) {
  let mensagem = 'Olá! Vim pelo site Toca dos CDs e gostaria de tirar uma dúvida.';
  if (itens.length) {
    const lista = itens.map((cd) => `- ${cd.album} (${cd.banda}): ${formatarPreco(cd.preco)}`);
    mensagem = ['Olá! Vim pelo site Toca dos CDs e tenho interesse nestes CDs:', ...lista, total].join('\n');
  }
  const link = $('link-whatsapp');
  link.href = `${link.href.split('?')[0]}?text=${encodeURIComponent(mensagem)}`;
}

// Texto dos botões
function atualizarBotoes() {
  document.querySelectorAll('[data-comprar]').forEach((botao) => {
    const noCarrinho = carrinho.has(botao.dataset.comprar);
    botao.textContent = noCarrinho ? '✓ No carrinho' : botao.dataset.rotulo;
    botao.setAttribute('aria-label', noCarrinho
      ? `✓ No carrinho: ${botao.dataset.album}. Clique para remover`
      : `${botao.dataset.rotulo}: ${botao.dataset.album}`);
  });
}

// Player do Spotify, carregado só no clique para não gravar cookies antes
function abrirPlayer() {
  const ativo = document.querySelector('[data-artista].ativo');
  $('spotify').src = `https://open.spotify.com/embed/artist/${ativo.dataset.artista}`;
  $('spotify').title = `Player do Spotify: ${ativo.textContent}`;
  $('spotify').hidden = false;
  $('btn-player').hidden = true;
}

function trocarArtista(botao) {
  document.querySelectorAll('[data-artista]').forEach((item) => {
    item.classList.toggle('ativo', item === botao);
    item.setAttribute('aria-pressed', String(item === botao));
  });
  abrirPlayer();
}

// Cliques
document.addEventListener('click', (evento) => {
  const filtro = evento.target.closest('[data-filtro]');
  if (filtro) {
    aplicarFiltro(filtro.dataset.filtro);
    if (filtro.matches('.chip')) $('vitrine').scrollIntoView();
  }

  const comprar = evento.target.closest('[data-comprar]');
  if (comprar) alternarCarrinho(comprar.dataset.comprar);

  const artista = evento.target.closest('[data-artista]');
  if (artista) trocarArtista(artista);

  if (evento.target.closest('#btn-player')) {
    abrirPlayer();
    $('spotify').focus();
  }

  const remover = evento.target.closest('[data-remover]');
  if (remover) {
    alternarCarrinho(remover.dataset.remover);
    $('total-carrinho').focus();
  }

  // Fecha o menu ao clicar num link
  if (evento.target.closest('.nav-list a')) {
    abrirMenu(false);
    medirCabecalho(); // já com o menu fechado, antes de a página rolar
  }
});

// Menu do celular
function abrirMenu(aberto) {
  $('menu-lista').classList.toggle('aberto', aberto);
  $('btn-menu').setAttribute('aria-expanded', String(aberto));
  $('btn-menu').setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu de navegação');
}

$('btn-menu').addEventListener('click', () => {
  abrirMenu(!$('menu-lista').classList.contains('aberto'));
});

// Altura do cabeçalho fixo, usada na rolagem até as seções
function medirCabecalho() {
  const altura = document.querySelector('.header').offsetHeight;
  document.documentElement.style.setProperty('--altura-cabecalho', `${altura}px`);
}

new ResizeObserver(medirCabecalho).observe(document.querySelector('.header'));

// Tamanho da fonte
let tamanhoFonte = 100; // em %

function definirFonte(valor) {
  tamanhoFonte = valor;
  document.documentElement.style.fontSize = `${valor}%`;
}

$('btn-fonte-menos').addEventListener('click', () => definirFonte(Math.max(tamanhoFonte - 12.5, 75)));
$('btn-fonte-mais').addEventListener('click', () => definirFonte(Math.min(tamanhoFonte + 12.5, 150)));
$('btn-fonte-normal').addEventListener('click', () => definirFonte(100));

// Alto contraste
$('btn-contraste').addEventListener('click', () => {
  const ativo = document.body.classList.toggle('alto-contraste');
  $('btn-contraste').setAttribute('aria-pressed', String(ativo));
});

// CEP e máscaras
function definirErro(campo, mensagem) {
  campo.setAttribute('aria-invalid', 'true');
  $(`erro-${campo.id}`).textContent = mensagem;
}

function limparErro(campo) {
  campo.removeAttribute('aria-invalid');
  $(`erro-${campo.id}`).textContent = '';
}

async function consultarCep(cep) {
  statusCep.textContent = 'Buscando CEP...';
  limparErro(inputCep);

  try {
    const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    if (!resposta.ok) throw new Error(`ViaCEP respondeu ${resposta.status}`);
    const dados = await resposta.json();

    if (dados.erro) {
      definirErro(inputCep, 'CEP não encontrado. Verifique os números.');
      return;
    }

    $('logradouro').value = dados.logradouro ?? '';
    $('bairro').value = dados.bairro ?? '';
    $('cidade').value = `${dados.localidade}/${dados.uf}`;
    ['logradouro', 'bairro', 'cidade'].forEach((id) => limparErro($(id)));
    $('numero').focus();
  } catch (erro) {
    console.error(erro);
    definirErro(inputCep, 'Falha ao consultar o CEP. Preencha o endereço à mão.');
  } finally {
    statusCep.textContent = '';
  }
}

inputCep.addEventListener('input', () => {
  const numeros = inputCep.value.replace(/\D/g, '').slice(0, 8);
  inputCep.value = numeros.replace(/^(\d{5})(\d)/, '$1-$2');
  if (numeros.length === 8) consultarCep(numeros);
});

inputTelefone.addEventListener('input', () => {
  inputTelefone.value = inputTelefone.value
    .replace(/\D/g, '')
    .slice(0, 11)
    .replace(/^(\d{2})(\d)/, '($1) $2')
    .replace(/(\d{4,5})(\d{4})$/, '$1-$2');
});

// Validação
function validarFormulario() {
  const invalidos = [];

  // Carrinho
  const erroCarrinho = $('erro-carrinho');
  erroCarrinho.textContent = '';
  if (carrinho.size === 0) {
    erroCarrinho.textContent = 'Escolha pelo menos um CD no catálogo.';
    invalidos.push($('total-carrinho'));
  }

  // Campos de texto
  const campos = {
    nome: 'Informe seu nome completo (mínimo 3 letras).',
    email: 'Informe um e-mail válido.',
    telefone: 'Informe um telefone com DDD.',
    cep: 'Informe um CEP com 8 números.',
    logradouro: 'Informe a rua ou avenida.',
    numero: 'Informe o número (ou S/N).',
    bairro: 'Informe o bairro.',
    cidade: 'Informe a cidade e o estado.'
  };

  Object.entries(campos).forEach(([id, mensagem]) => {
    const campo = $(id);
    const telefoneCurto = id === 'telefone' && campo.value.replace(/\D/g, '').length < 10;
    if (!campo.checkValidity() || !campo.value.trim() || telefoneCurto) {
      definirErro(campo, mensagem);
      invalidos.push(campo);
    } else {
      limparErro(campo);
    }
  });

  // Forma de envio
  const erroEntrega = $('erro-entrega');
  erroEntrega.textContent = '';
  if (!formPedido.querySelector('input[name="entrega"]:checked')) {
    erroEntrega.textContent = 'Escolha a forma de envio.';
    invalidos.push(formPedido.querySelector('input[name="entrega"]'));
  }

  // Termo
  const termo = $('termo');
  if (termo.checked) {
    limparErro(termo);
  } else {
    definirErro(termo, 'Marque a caixa para continuar.');
    invalidos.push(termo);
  }

  // Foca o primeiro erro
  if (invalidos.length) invalidos[0].focus();
  return invalidos.length === 0;
}

// Limpa o erro ao digitar
formPedido.addEventListener('input', (evento) => {
  const campo = evento.target;
  if (campo.name === 'entrega') $('erro-entrega').textContent = '';
  else if (campo.id && $(`erro-${campo.id}`)) limparErro(campo);
});

formPedido.addEventListener('submit', (evento) => {
  evento.preventDefault();
  feedback.hidden = true;
  if (!validarFormulario()) return;

  const dados = new FormData(formPedido);
  const albuns = [...carrinho.values()].map((cd) => cd.album).join(', ');

  feedback.textContent = `Pedido registrado, ${dados.get('nome')}! CDs: ${albuns}. `
    + `Preço e estado seriam confirmados pelo WhatsApp ${dados.get('telefone')} antes do pagamento. `
    + 'Este é um projeto de estudo: nada foi enviado de verdade.';
  feedback.hidden = false;

  formPedido.reset();
  carrinho.clear();
  renderCarrinho();
  atualizarBotoes();
  feedback.focus();
});

// Início
$('ano-atual').textContent = new Date().getFullYear();
$('lista-destaques').replaceChildren(...cdsDaLoja.slice(0, 4).map(criarCardDestaque));
renderCatalogo();
renderCarrinho();
// rolagem suave só depois de carregar
window.addEventListener('load', () => document.documentElement.classList.add('carregada'));
