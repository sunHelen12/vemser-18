// Guardar preferências entre as páginas
// try/catch porque o localStorage pode estar bloqueado no navegador
function salvar(chave, valor) {
  try {
    localStorage.setItem(chave, valor);
  } catch (erro) {
    // sem localStorage o site continua funcionando, só não lembra a escolha
  }
}

function ler(chave) {
  try {
    return localStorage.getItem(chave);
  } catch (erro) {
    return null;
  }
}

// Ano atualizado no rodapé
const ano = document.querySelector("#ano");
if (ano) {
  ano.textContent = new Date().getFullYear();
}

// altera o font-size do html, e como o CSS usa rem, o site inteiro acompanha
const TAMANHO_MINIMO = 90;
const TAMANHO_MAXIMO = 150;
let tamanhoFonte = Number(ler("tamanhoFonte")) || 100;

function aplicarTamanhoFonte() {
  document.documentElement.style.fontSize = tamanhoFonte + "%";
  salvar("tamanhoFonte", tamanhoFonte);
}

document.querySelector("#btn-aumentar")?.addEventListener("click", () => {
  if (tamanhoFonte < TAMANHO_MAXIMO) {
    tamanhoFonte += 10;
    aplicarTamanhoFonte();
  }
});

document.querySelector("#btn-diminuir")?.addEventListener("click", () => {
  if (tamanhoFonte > TAMANHO_MINIMO) {
    tamanhoFonte -= 10;
    aplicarTamanhoFonte();
  }
});

aplicarTamanhoFonte();

// liga a classe no body e atualiza o aria-pressed para o leitor de tela saber o estado
const btnContraste = document.querySelector("#btn-contraste");

function aplicarContraste(ligado) {
  document.body.classList.toggle("alto-contraste", ligado);
  btnContraste?.setAttribute("aria-pressed", String(ligado));
  salvar("altoContraste", ligado);
}

btnContraste?.addEventListener("click", () => {
  const ligado = btnContraste.getAttribute("aria-pressed") !== "true";
  aplicarContraste(ligado);
});

aplicarContraste(ler("altoContraste") === "true");

// Filtro preto e branco nas imagens
// cada botão encontra a sua imagem pelo aria-controls
document.querySelectorAll(".btn-filtro").forEach((botao) => {
  const imagem = document.getElementById(botao.getAttribute("aria-controls"));

  botao.addEventListener("click", () => {
    const ligado = botao.getAttribute("aria-pressed") !== "true";
    imagem?.classList.toggle("filtro-ativo", ligado);
    botao.setAttribute("aria-pressed", String(ligado));
  });
});

// Formulário de contato
const formulario = document.querySelector("#form-contato");
const mensagemFormulario = document.querySelector("#mensagem-formulario");

// pega o texto do label sem o asterisco
function nomeDoCampo(campo) {
  const label = document.querySelector(`label[for="${campo.id}"]`);
  return label ? label.textContent.replace("*", "").trim() : campo.name;
}

// monta uma mensagem clara para cada tipo de erro
function mensagemDeErro(campo) {
  const nome = nomeDoCampo(campo);

  if (campo.validity.valueMissing) {
    if (campo.type === "checkbox") {
      return "Marque a autorização para podermos responder sua solicitação.";
    }
    return `O campo ${nome} é obrigatório.`;
  }
  if (campo.validity.typeMismatch && campo.type === "email") {
    return "Digite um e-mail válido, por exemplo: maria@email.com";
  }
  if (campo.validity.tooShort) {
    return `O campo ${nome} precisa ter pelo menos ${campo.minLength} caracteres.`;
  }
  if (campo.validity.patternMismatch) {
    return `O campo ${nome} está em formato inválido. Siga o exemplo acima.`;
  }
  if (campo.validity.rangeUnderflow || campo.validity.rangeOverflow) {
    return `O campo ${nome} deve ficar entre ${campo.min} e ${campo.max}.`;
  }
  return `Confira o campo ${nome}.`;
}

// mostra o erro em texto, ligado ao campo pelo aria-describedby
function mostrarErro(campo) {
  limparErro(campo);

  const erro = document.createElement("p");
  erro.className = "erro";
  erro.id = `erro-${campo.id}`;
  erro.textContent = mensagemDeErro(campo);

  // o erro vai depois da dica se existir ou depois do campo
  // checkbox fica dentro de .opcao, então o erro vai depois dela
  const dica = document.querySelector(`#dica-${campo.id}`);
  const local = campo.closest(".opcao") ?? dica ?? campo;
  local.insertAdjacentElement("afterend", erro);

  const descricao = campo.getAttribute("aria-describedby");
  campo.setAttribute("aria-describedby", descricao ? `${descricao} ${erro.id}` : erro.id);
  campo.setAttribute("aria-invalid", "true");
}

function limparErro(campo) {
  document.querySelector(`#erro-${campo.id}`)?.remove();
  campo.removeAttribute("aria-invalid");

  const descricao = campo.getAttribute("aria-describedby")?.replace(`erro-${campo.id}`, "").trim();
  if (descricao) {
    campo.setAttribute("aria-describedby", descricao);
  } else {
    campo.removeAttribute("aria-describedby");
  }
}

if (formulario) {
  // sem JS, a validação nativa do HTML continua funcionando
  formulario.noValidate = true;

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const campos = [...formulario.querySelectorAll("input, textarea")];
    const invalidos = campos.filter((campo) => !campo.checkValidity());

    campos.forEach(limparErro);
    invalidos.forEach(mostrarErro);

    if (invalidos.length > 0) {
      const plural = invalidos.length > 1 ? "campos precisam" : "campo precisa";
      mensagemFormulario.textContent = `${invalidos.length} ${plural} de correção. Confira as mensagens abaixo de cada campo.`;
      invalidos[0].focus(); // leva o foco direto para o primeiro erro
      return;
    }

    // sem servidor, só confirmamos o envio na tela
    const nome = formulario.querySelector("#nome").value.trim();
    mensagemFormulario.textContent = `Obrigado, ${nome}! Sua solicitação foi enviada. Vamos responder por e-mail ou telefone em até 2 dias úteis.`;
    formulario.reset();
    mensagemFormulario.setAttribute("tabindex", "-1");
    mensagemFormulario.focus();
  });

  // quando a pessoa corrige o campo, o erro some
  formulario.addEventListener("input", (evento) => {
    const campo = evento.target;
    if (campo.getAttribute("aria-invalid") === "true" && campo.checkValidity()) {
      limparErro(campo);
    }
  });

  formulario.addEventListener("change", (evento) => {
    const campo = evento.target;
    if (campo.getAttribute("aria-invalid") === "true" && campo.checkValidity()) {
      limparErro(campo);
    }
  });
}
