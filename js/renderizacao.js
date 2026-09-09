const nomesDasPrioridades = {
  baixa: "Baixa",
  media: "Média",
  alta: "Alta"
};

function criarParagrafo(rotulo, valor, classe = "") {
  const paragrafo = document.createElement("p");
  if (classe) paragrafo.className = classe;

  const destaque = document.createElement("strong");
  destaque.textContent = `${rotulo}: `;
  paragrafo.append(destaque, valor);

  return paragrafo;
}

export function criarCartao(tarefa) {
  const item = document.createElement("li");
  const cartao = document.createElement("article");
  cartao.className = "cartao";
  cartao.dataset.tarefaId = tarefa.id;

  const cabecalho = document.createElement("div");
  cabecalho.className = "cabecalho-cartao";

  const titulo = document.createElement("h4");
  titulo.textContent = tarefa.titulo;

  const prioridade = document.createElement("p");
  prioridade.className = `prioridade prioridade-${tarefa.prioridade}`;
  prioridade.textContent = nomesDasPrioridades[tarefa.prioridade] ?? tarefa.prioridade;

  cabecalho.append(titulo, prioridade);

  const projeto = criarParagrafo("Projeto", tarefa.projeto);
  const responsavel = criarParagrafo("Responsável", tarefa.responsavel);
  const prazo = criarParagrafo("Prazo", "", "prazo");
  const data = document.createElement("time");
  data.dateTime = tarefa.prazo;
  data.textContent = new Intl.DateTimeFormat("pt-BR", { timeZone: "UTC" })
    .format(new Date(`${tarefa.prazo}T00:00:00Z`));
  prazo.append(data);

  const botao = document.createElement("button");
  botao.className = "btn-detalhes";
  botao.type = "button";
  botao.dataset.acao = "ver-detalhes";
  const textoDoBotao = document.createElement("span");
  textoDoBotao.textContent = "Ver detalhes";
  botao.append(textoDoBotao);

  cartao.append(cabecalho, projeto, responsavel, prazo, botao);
  item.append(cartao);
  return item;
}

export function renderizarTarefas(tarefas, quadro = document.querySelector("[data-quadro]")) {
  if (!quadro) return;
  const listas = quadro.querySelectorAll("[data-lista-status]");

  listas.forEach((lista) => {
    const status = lista.dataset.listaStatus;
    const cartoes = tarefas
      .filter((tarefa) => tarefa.status === status)
      .map(criarCartao);

    if (cartoes.length === 0) {
      const itemVazio = document.createElement("li");
      itemVazio.className = "coluna-vazia";
      itemVazio.textContent = "Nenhuma tarefa neste status.";
      lista.replaceChildren(itemVazio);
      return;
    }

    lista.replaceChildren(...cartoes);
  });
}

export function renderizarResumo(visiveisCount, totalTarefas, estado, elementoEstado = document.querySelector("[data-estado]")) {
  if (!elementoEstado) return;

  if (estado.carregamento === "carregando") {
    elementoEstado.textContent = "Carregando tarefas...";
    return;
  }

  if (estado.carregamento === "erro") {
    elementoEstado.textContent = estado.erro
      ? `Erro: ${estado.erro}. Verifique os dados e recarregue a página.`
      : "Falha ao carregar as tarefas. Recarregue a página.";
    return;
  }

  if (totalTarefas === 0) {
    elementoEstado.textContent = "Nenhuma tarefa foi cadastrada.";
    return;
  }

  if (visiveisCount === 0) {
    elementoEstado.textContent = "Nenhuma tarefa encontrada. Altere ou limpe os critérios.";
    return;
  }

  elementoEstado.textContent = `${visiveisCount} de ${totalTarefas} tarefas`;
}

export function instalarEventosDoQuadro(quadro, tarefasOuGetter) {
  quadro.addEventListener("click", (evento) => {
    if (!(evento.target instanceof Element)) return;

    const botao = evento.target.closest('button[data-acao="ver-detalhes"]');
    if (!botao || !quadro.contains(botao)) return;

    const cartao = botao.closest("[data-tarefa-id]");
    const tarefas = typeof tarefasOuGetter === "function" ? tarefasOuGetter() : tarefasOuGetter;
    const tarefa = tarefas?.find((item) => item.id === cartao?.dataset.tarefaId);
    if (!tarefa) return;

    console.log("Detalhes da tarefa:", tarefa);
  });
}
