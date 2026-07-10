const botao = document.querySelector(".btn-flutuante");
const modal = document.getElementById("modal-tarefa"); 
const form = document.getElementById("form-tarefa");

const input = document.getElementById("titulo-tarefa");
const select = document.getElementById("prioridade-tarefa");

const cancelar = document.getElementById("cancelar-tarefa");
const lista = document.querySelector(".lista-tarefas");

function abrirModal() {
  modal.classList.add("ativo");
  input.focus();
}

function fecharModal() {
  modal.classList.remove("ativo");
  form.reset();
}

botao.addEventListener("click", abrirModal);
cancelar.addEventListener("click", fecharModal);

form.addEventListener("submit", (event) => {
  
  event.preventDefault();

  const texto = input.value.trim();

  if (!texto) return;

  const prioridade = select.value;

  let textoPrioridade = "Baixa";

  if (prioridade === "alta") {
    textoPrioridade = "Alta";
  } else if (prioridade === "media") {
    textoPrioridade = "Média";
  }

  const novoItem = document.createElement("li");
  novoItem.className = "card-tarefa";

  novoItem.innerHTML = `
    <div class="info-tarefa">
      <p>${texto}</p>
      <span class="prioridade ${prioridade}">${textoPrioridade}</span>
    </div>
    <div class="acoes-tarefa">
      <button class="btn-acao" aria-label="Editar tarefa">✏️</button>
      <button class="btn-acao" aria-label="Apagar tarefa">🗑️</button>
    </div>
  `;

  lista.appendChild(novoItem);

  fecharModal();
});