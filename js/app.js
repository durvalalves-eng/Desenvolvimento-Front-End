/* ═══════════════════════════════════════════════════════════════
   app.js — BOARD_V2.EXE Application Controller
   State management, filters, Gantt toggle, clock, menu system
   ═══════════════════════════════════════════════════════════════ */

// app.js (Linha 116)
const dados = await carregarTarefas("./dados.json"); // Certifique-se de que o dados.json contém as 25 tarefas

import { carregarTarefas } from "./dados.js?v=3";
import {
  instalarEventosDoQuadro,
  renderizarTarefas,
  renderizarGantt,
  renderizarResumo
} from "./renderizacao.js?v=3";

/* ─── Application State ─── */
export const estado = {
  tarefas: [],
  busca: "",
  filtro: "todos", // todos | art | dev
  carregamento: "carregando",
  erro: null
};

/* ─── DOM References ─── */
const quadro = document.querySelector("[data-quadro]");
const elementoEstado = document.querySelector("[data-estado]");
const formFiltros = document.getElementById("form-filtros");
const campoBusca = document.getElementById("busca-tarefa");
const btnLimpar = document.getElementById("btn-limpar-filtros");
const btnToggleGantt = document.getElementById("btn-toggle-gantt");
const ganttContainer = document.getElementById("gantt-section");
const clockDisplay = document.getElementById("clock-display");

if (!quadro || !elementoEstado || !formFiltros || !campoBusca || !btnLimpar) {
  throw new Error("Elementos necessários não encontrados no DOM.");
}

/* ─── Filter logic ─── */
export function selecionarTarefas(estadoApp) {
  const termo = estadoApp.busca.trim().toLowerCase();

  return estadoApp.tarefas.filter((tarefa) => {
    const combinaBusca = termo === "" || tarefa.titulo.toLowerCase().includes(termo);

    let combinaFiltro = true;
    if (estadoApp.filtro === "art") {
      combinaFiltro = tarefa.tipo === "art";
    } else if (estadoApp.filtro === "dev") {
      combinaFiltro = tarefa.tipo === "dev";
    }

    return combinaBusca && combinaFiltro;
  });
}

/* ─── Render everything ─── */
export function renderizarAplicacao(estadoApp) {
  const visiveis = selecionarTarefas(estadoApp);
  renderizarTarefas(visiveis, quadro);
  renderizarGantt(visiveis);
  renderizarResumo(visiveis.length, estadoApp.tarefas.length, estadoApp, elementoEstado);
}

/* ─── Event wiring ─── */
function configurarEventos() {
  formFiltros.addEventListener("submit", (e) => e.preventDefault());

  campoBusca.addEventListener("input", (e) => {
    estado.busca = e.currentTarget.value;
    renderizarAplicacao(estado);
  });

  formFiltros.querySelectorAll('input[name="filter-type"]').forEach((radio) => {
    radio.addEventListener("change", (e) => {
      if (e.currentTarget.checked) {
        estado.filtro = e.currentTarget.value;
        renderizarAplicacao(estado);
      }
    });
  });

  btnLimpar.addEventListener("click", () => {
    estado.busca = "";
    estado.filtro = "todos";
    formFiltros.reset();
    campoBusca.value = "";
    const r = formFiltros.querySelector('#filter-todos');
    if (r) r.checked = true;
    renderizarAplicacao(estado);
  });

  if (btnToggleGantt && ganttContainer) {
    btnToggleGantt.addEventListener("click", () => {
      ganttContainer.classList.toggle("collapsed");
      btnToggleGantt.textContent = ganttContainer.classList.contains("collapsed")
        ? "[+] EXPANDIR GANTT"
        : "[-] RECOLHER GANTT";
    });
  }
}

/* ─── Retro clock in status bar ─── */
function iniciarRelogio() {
  if (!clockDisplay) return;
  const tick = () => {
    const now = new Date();
    clockDisplay.textContent = now.toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit"
    });
  };
  tick();
  setInterval(tick, 30000);
}

/* ─── Bootstrap ─── */
async function iniciarAplicacao() {
  estado.carregamento = "carregando";
  renderizarAplicacao(estado);

  instalarEventosDoQuadro(quadro);
  configurarEventos();
  iniciarRelogio();

  try {
    const dados = await carregarTarefas("./dados.json");
    estado.tarefas = dados;
    estado.carregamento = "sucesso";
    estado.erro = null;
    renderizarAplicacao(estado);
  } catch (erro) {
    estado.carregamento = "erro";
    estado.erro = erro.message || "Erro desconhecido";
    renderizarAplicacao(estado);
  }
}

window.estado = estado;
window.selecionarTarefas = selecionarTarefas;
window.renderizarAplicacao = renderizarAplicacao;

iniciarAplicacao();
