import { carregarTarefas } from "./dados.js";
import {
  instalarEventosDoQuadro,
  renderizarTarefas,
  renderizarResumo
} from "./renderizacao.js";

// Objeto de estado único canônico da aplicação (Slide 8)
export const estado = {
  tarefas: [],
  busca: "",
  status: "todos",
  prioridade: "todas",
  ordenacao: "prazo-asc",
  carregamento: "carregando",
  erro: null
};

// Referências aos elementos fixos do DOM
const quadro = document.querySelector("[data-quadro]");
const elementoEstado = document.querySelector("[data-estado]");
const formFiltros = document.getElementById("form-filtros");
const campoBusca = document.getElementById("busca-tarefa");
const campoOrdenacao = document.getElementById("ordenacao-tarefas");
const btnLimpar = document.getElementById("btn-limpar-filtros");

if (!quadro || !elementoEstado || !formFiltros || !campoBusca || !campoOrdenacao || !btnLimpar) {
  throw new Error("Elementos necessários para iniciar a aplicação não foram encontrados.");
}

/**
 * Função de derivação pura:
 * Recebe o estado e devolve a lista visível após busca, filtros e ordenação.
 * Não consulta nem altera o DOM e não modifica estado.tarefas.
 */
export function selecionarTarefas(estadoApp) {
  const termo = estadoApp.busca.trim().toLowerCase();

  const filtradas = estadoApp.tarefas.filter((tarefa) => {
    const combinaBusca = termo === "" || tarefa.titulo.toLowerCase().includes(termo);
    const combinaStatus = estadoApp.status === "todos" || tarefa.status === estadoApp.status;
    const combinaPrioridade = estadoApp.prioridade === "todas" || tarefa.prioridade === estadoApp.prioridade;
    return combinaBusca && combinaStatus && combinaPrioridade;
  });

  if (estadoApp.ordenacao === "prazo-asc") {
    return [...filtradas].sort((a, b) => a.prazo.localeCompare(b.prazo));
  }
  if (estadoApp.ordenacao === "prazo-desc") {
    return [...filtradas].sort((a, b) => b.prazo.localeCompare(a.prazo));
  }

  return filtradas;
}

/**
 * Ponto único de sincronização:
 * Deriva a lista visível uma única vez e atualiza cartões e mensagens no DOM.
 */
export function renderizarAplicacao(estadoApp) {
  const visiveis = selecionarTarefas(estadoApp);
  renderizarTarefas(visiveis, quadro);
  renderizarResumo(visiveis.length, estadoApp.tarefas.length, estadoApp, elementoEstado);
  sincronizarParametrosUrl(estadoApp);
}

/**
 * Atualiza os parâmetros na URL (desafio opcional) sem recarregar a página
 */
function sincronizarParametrosUrl(estadoApp) {
  try {
    const params = new URLSearchParams();
    if (estadoApp.busca.trim()) params.set("busca", estadoApp.busca.trim());
    if (estadoApp.status !== "todos") params.set("status", estadoApp.status);
    if (estadoApp.prioridade !== "todas") params.set("prioridade", estadoApp.prioridade);
    if (estadoApp.ordenacao !== "prazo-asc") params.set("ordenacao", estadoApp.ordenacao);

    const queryString = params.toString();
    const novaUrl = queryString
      ? `${window.location.pathname}?${queryString}`
      : window.location.pathname;

    window.history.replaceState(null, "", novaUrl);
  } catch {
    // Ignora em ambientes restritos
  }
}

/**
 * Lê parâmetros da URL no carregamento inicial (desafio opcional)
 */
function restaurarParametrosUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    const buscaParam = params.get("busca");
    const statusParam = params.get("status");
    const prioridadeParam = params.get("prioridade");
    const ordenacaoParam = params.get("ordenacao");

    if (buscaParam) {
      estado.busca = buscaParam;
      campoBusca.value = buscaParam;
    }

    if (statusParam && ["todos", "a-fazer", "em-andamento", "em-revisao", "concluida"].includes(statusParam)) {
      estado.status = statusParam;
      const radio = formFiltros.querySelector(`input[name="status"][value="${statusParam}"]`);
      if (radio) radio.checked = true;
    }

    if (prioridadeParam && ["todas", "baixa", "media", "alta"].includes(prioridadeParam)) {
      estado.prioridade = prioridadeParam;
      const radio = formFiltros.querySelector(`input[name="prioridade"][value="${prioridadeParam}"]`);
      if (radio) radio.checked = true;
    }

    if (ordenacaoParam && ["prazo-asc", "prazo-desc", "padrao"].includes(ordenacaoParam)) {
      estado.ordenacao = ordenacaoParam;
      campoOrdenacao.value = ordenacaoParam;
    }
  } catch {
    // Continua com os padrões se a leitura da URL falhar
  }
}

/**
 * Configura ouvintes dos controles de busca, filtros, ordenação e limpeza.
 */
function configurarEventosDosControles() {
  // Evita recarregamento de página ao teclar Enter no formulário
  formFiltros.addEventListener("submit", (evento) => {
    evento.preventDefault();
  });

  // Busca por título reage ao evento input
  campoBusca.addEventListener("input", (evento) => {
    estado.busca = evento.currentTarget.value;
    renderizarAplicacao(estado);
  });

  // Filtros por status reagem ao evento change
  const radiosStatus = formFiltros.querySelectorAll('input[name="status"]');
  radiosStatus.forEach((radio) => {
    radio.addEventListener("change", (evento) => {
      if (evento.currentTarget.checked) {
        estado.status = evento.currentTarget.value;
        renderizarAplicacao(estado);
      }
    });
  });

  // Filtros por prioridade reagem ao evento change
  const radiosPrioridade = formFiltros.querySelectorAll('input[name="prioridade"]');
  radiosPrioridade.forEach((radio) => {
    radio.addEventListener("change", (evento) => {
      if (evento.currentTarget.checked) {
        estado.prioridade = evento.currentTarget.value;
        renderizarAplicacao(estado);
      }
    });
  });

  // Ordenação por prazo reage ao evento change
  campoOrdenacao.addEventListener("change", (evento) => {
    estado.ordenacao = evento.currentTarget.value;
    renderizarAplicacao(estado);
  });

  // Botão "Limpar filtros" restaura estado e controles visuais sem desviar foco
  btnLimpar.addEventListener("click", () => {
    estado.busca = "";
    estado.status = "todos";
    estado.prioridade = "todas";
    estado.ordenacao = "prazo-asc";

    // Restaura os controles visuais
    formFiltros.reset();
    campoBusca.value = "";
    campoOrdenacao.value = "prazo-asc";

    const radioStatusTodos = formFiltros.querySelector('input[name="status"][value="todos"]');
    if (radioStatusTodos) radioStatusTodos.checked = true;

    const radioPrioridadeTodas = formFiltros.querySelector('input[name="prioridade"][value="todas"]');
    if (radioPrioridadeTodas) radioPrioridadeTodas.checked = true;

    renderizarAplicacao(estado);
  });
}

/**
 * Inicialização da aplicação
 */
async function iniciarAplicacao() {
  // Restaura parâmetros da URL caso existam
  restaurarParametrosUrl();

  // 1. Estado inicial de carregamento
  estado.carregamento = "carregando";
  renderizarAplicacao(estado);

  // 2. Instala delegação de eventos do quadro uma única vez
  instalarEventosDoQuadro(quadro, () => estado.tarefas);

  // 3. Conecta eventos dos controles
  configurarEventosDosControles();

  // 4. Carrega dados via Fetch API
  try {
    const dados = await carregarTarefas("./dados.json");
    estado.tarefas = dados;
    estado.carregamento = "sucesso";
    estado.erro = null;
    renderizarAplicacao(estado);
    console.log("Estado inicial carregado:", estado);
  } catch (erro) {
    estado.carregamento = "erro";
    estado.erro = erro.message || "Erro desconhecido ao carregar tarefas";
    renderizarAplicacao(estado);
    console.error("Falha ao inicializar dados:", erro);
  }
}

// Expõe no console para inspeção durante a prática e testes (Slides 9 e 16)
window.estado = estado;
window.selecionarTarefas = selecionarTarefas;
window.renderizarAplicacao = renderizarAplicacao;

// Inicia a aplicação
iniciarAplicacao();
