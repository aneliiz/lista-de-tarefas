const botao = document.querySelector(".btn-flutuante");
const modal = document.getElementById("modal-tarefa");
const form = document.getElementById("form-tarefa");

const input = document.getElementById("titulo-tarefa");
const select = document.getElementById("prioridade-tarefa");

const cancelar = document.getElementById("cancelar-tarefa");
const gruposTarefas = document.getElementById("grupos-tarefas");
const containerPrincipal = document.querySelector(".app-container");
const tituloModal = document.querySelector(".modal-content h3");
const botaoSubmit = document.querySelector(".modal-actions button[type='submit']");

let tarefaEditando = null;

function abrirModal() {
  modal.classList.add("ativo");
  input.focus();
}

function fecharModal() {
  modal.classList.remove("ativo");
  form.reset();
  tarefaEditando = null;
  tituloModal.textContent = "Nova tarefa";
  botaoSubmit.textContent = "Adicionar";
}

function obterTextoPrioridade(prioridade) {
  if (prioridade === "alta") {
    return "Alta";
  }

  if (prioridade === "media") {
    return "Média";
  }

  return "Baixa";
}

function criarCardTarefa(texto, prioridade) {
  const novoItem = document.createElement("li");
  novoItem.className = "card-tarefa";

  novoItem.innerHTML = `
    <div class="info-tarefa">
      <p>${texto}</p>
      <span class="prioridade ${prioridade}">${obterTextoPrioridade(prioridade)}</span>
    </div>
    <div class="acoes-tarefa">
     <button class="btn-acao" aria-label="Editar tarefa">
     <img src="assets/editar.png" alt="">
     </button>
     <button class="btn-acao" aria-label="Apagar tarefa">
     <img src="assets/lixeira.png" alt="">
     </button>
    </div>
  `;

  return novoItem;
}

function formatarDataParaExibir(data) {
  const diasSemana = ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];
  const meses = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];

  const diaSemana = diasSemana[data.getDay()];
  const dia = String(data.getDate()).padStart(2, "0");
  const mes = meses[data.getMonth()];

  return `${diaSemana}, ${dia} de ${mes}`;
}

function obterDataISO(data) {
  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const dia = String(data.getDate()).padStart(2, "0");

  return `${ano}-${mes}-${dia}`;
}

function criarGrupoData(data) {
  const secao = document.createElement("section");
  secao.className = "dia-grupo";

  const dataISO = obterDataISO(data);
  const textoData = formatarDataParaExibir(data);

  secao.innerHTML = `
    <time datetime="${dataISO}">${textoData}</time>
    <ul class="lista-tarefas"></ul>
  `;

  return secao;
}

function obterOuCriarGrupo(data) {
  const dataISO = obterDataISO(data);
  const grupoExistente = gruposTarefas.querySelector(`.dia-grupo time[datetime="${dataISO}"]`);

  if (grupoExistente) {
    return grupoExistente.closest(".dia-grupo").querySelector(".lista-tarefas");
  }

  const novoGrupo = criarGrupoData(data);
  gruposTarefas.prepend(novoGrupo);
  return novoGrupo.querySelector(".lista-tarefas");
}

function excluirTarefa(card) {
  const grupo = card.closest(".dia-grupo");
  card.remove();

  if (grupo && grupo.querySelectorAll(".card-tarefa").length === 0) {
    grupo.remove();
  }
}

function preencherModalParaEdicao(card) {
  const texto = card.querySelector(".info-tarefa p").textContent.trim();
  const prioridadeElemento = card.querySelector(".prioridade");

  let prioridade = "baixa";

  if (prioridadeElemento.classList.contains("alta")) {
    prioridade = "alta";
  } else if (prioridadeElemento.classList.contains("media")) {
    prioridade = "media";
  }

  input.value = texto;
  select.value = prioridade;

  tarefaEditando = card;
  tituloModal.textContent = "Editar tarefa";
  botaoSubmit.textContent = "Salvar";
  abrirModal();
}

function salvarEdicao(card, texto, prioridade) {
  const info = card.querySelector(".info-tarefa");
  info.querySelector("p").textContent = texto;

  const prioridadeElemento = info.querySelector(".prioridade");
  prioridadeElemento.className = `prioridade ${prioridade}`;
  prioridadeElemento.textContent = obterTextoPrioridade(prioridade);
}

botao.addEventListener("click", function () {
  tarefaEditando = null;
  tituloModal.textContent = "Nova tarefa";
  botaoSubmit.textContent = "Adicionar";
  abrirModal();
});

cancelar.addEventListener("click", fecharModal);

containerPrincipal.addEventListener("click", function (event) {
  const botaoClicado = event.target.closest("button");

  if (!botaoClicado) return;

  const card = botaoClicado.closest(".card-tarefa");

  if (!card) return;

  if (botaoClicado.getAttribute("aria-label") === "Apagar tarefa") {
    excluirTarefa(card);
    return;
  }

  if (botaoClicado.getAttribute("aria-label") === "Editar tarefa") {
    preencherModalParaEdicao(card);
  }
});

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const texto = input.value.trim();

  if (!texto) return;

  const prioridade = select.value;

  if (tarefaEditando) {
    salvarEdicao(tarefaEditando, texto, prioridade);
  } else {
    const listaDoDia = obterOuCriarGrupo(new Date());
    listaDoDia.appendChild(criarCardTarefa(texto, prioridade));
  }

  fecharModal();
});