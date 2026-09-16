/* ═══════════════════════════════════════════════════════════════
   renderizacao.js — Rendering engine for BOARD_V2.EXE
   Creates Kanban cards (3D flip), Gantt bars, and cross-highlights
   ═══════════════════════════════════════════════════════════════ */

const nomesDasPrioridades = {
  baixa: "LOW",
  media: "MED",
  alta: "HIGH"
};

function criarParagrafo(rotulo, valor) {
  const p = document.createElement("p");
  const strong = document.createElement("strong");
  strong.textContent = `${rotulo}: `;
  p.append(strong, valor);
  return p;
}

/* ─── Create a single Kanban card (3D flip) ─── */
export function criarCartao(tarefa) {
  const li = document.createElement("li");

  const container = document.createElement("div");
  container.className = "cartao-container";
  container.dataset.tarefaId = tarefa.id;

  const cartao = document.createElement("article");
  cartao.className = "cartao";

  // ── FRONT FACE ──
  const front = document.createElement("div");
  front.className = "cartao-face cartao-front";

  const cabecalho = document.createElement("div");
  cabecalho.className = "cabecalho-cartao";

  const titulo = document.createElement("h4");
  titulo.textContent = tarefa.titulo;

  const prioridade = document.createElement("span");
  prioridade.className = `prioridade prioridade-${tarefa.prioridade}`;
  prioridade.textContent = nomesDasPrioridades[tarefa.prioridade] ?? tarefa.prioridade;

  cabecalho.append(titulo, prioridade);

  const responsavel = criarParagrafo("RESP", tarefa.responsavel);
  const prazoFormatado = new Intl.DateTimeFormat("pt-BR", { timeZone: "UTC" })
    .format(new Date(`${tarefa.prazo}T00:00:00Z`));
  const prazo = criarParagrafo("PRAZO", prazoFormatado);

  const btnFlip = document.createElement("button");
  btnFlip.className = "btn-3d btn-detalhes";
  btnFlip.type = "button";
  btnFlip.dataset.acao = "flip";
  btnFlip.textContent = "VER DESC. >";

  front.append(cabecalho, responsavel, prazo, btnFlip);

  // ── BACK FACE ──
  const back = document.createElement("div");
  back.className = "cartao-face cartao-back";

  const backTitle = document.createElement("h4");
  backTitle.textContent = tarefa.titulo;

  const desc = document.createElement("p");
  desc.textContent = tarefa.descricao;

  const checklistContainer = document.createElement("div");
  checklistContainer.style.marginTop = "4px";
  checklistContainer.style.flex = "1";

  const checklistLabel = document.createElement("p");
  checklistLabel.innerHTML = "<strong>SUB-TAREFAS:</strong>";
  checklistContainer.append(checklistLabel);

  const subtarefas = tarefa.subtarefas || ["Análise", "Execução", "Revisão"];
  subtarefas.forEach((sub) => {
    const label = document.createElement("label");
    label.className = "checklist-item";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    label.append(checkbox, ` ${sub}`);
    checklistContainer.append(label);
  });

  const btnBack = document.createElement("button");
  btnBack.className = "btn-3d btn-detalhes";
  btnBack.type = "button";
  btnBack.dataset.acao = "flip";
  btnBack.textContent = "< VOLTAR";

  back.append(backTitle, desc, checklistContainer, btnBack);

  cartao.append(front, back);
  container.append(cartao);
  li.append(container);

  return li;
}

/* ─── Render task cards into 5 Kanban columns ─── */
export function renderizarTarefas(tarefas, quadro) {
  if (!quadro) return;
  const listas = quadro.querySelectorAll("[data-lista-status]");

  listas.forEach((lista) => {
    const colStatus = lista.dataset.listaStatus;

    const cartoes = tarefas
      .filter((t) => t.status === colStatus)
      .map(criarCartao);

    if (cartoes.length === 0) {
      const vazio = document.createElement("li");
      vazio.className = "coluna-vazia";
      vazio.textContent = "[VAZIO]";
      lista.replaceChildren(vazio);
      return;
    }
    lista.replaceChildren(...cartoes);
  });
}

/* ─── Render Gantt chart bars with EGA colors ─── */
export function renderizarGantt(tarefas) {
  const ganttBody = document.getElementById("gantt-body");
  if (!ganttBody) return;
  ganttBody.innerHTML = "";

  const egaColors = [
    { bg: "#00AAAA", border: "#008888", text: "#000" },   // Cyan
    { bg: "#AA00AA", border: "#880088", text: "#FFF" },   // Magenta
    { bg: "#AAAA00", border: "#888800", text: "#000" },   // Yellow
    { bg: "#00AA00", border: "#008800", text: "#000" },   // Green
    { bg: "#AA0000", border: "#880000", text: "#FFF" },   // Red
    { bg: "#0000AA", border: "#000088", text: "#FFF" },   // Blue
    { bg: "#00FFFF", border: "#00AAAA", text: "#000" },   // Bright Cyan
    { bg: "#FF00FF", border: "#AA00AA", text: "#000" },   // Bright Magenta
  ];

  const startOfYear = new Date("2026-01-01T00:00:00Z");

  tarefas.forEach((tarefa, i) => {
    const row = document.createElement("div");
    row.className = "gantt-row";

    const name = document.createElement("div");
    name.className = "gantt-task-name";
    name.textContent = tarefa.titulo;
    name.title = tarefa.titulo;

    const timeline = document.createElement("div");
    timeline.className = "gantt-timeline";

    const date = new Date(`${tarefa.prazo}T00:00:00Z`);
    const diffDays = Math.floor((date - startOfYear) / (1000 * 60 * 60 * 24));

    const color = egaColors[i % egaColors.length];
    const bar = document.createElement("div");
    bar.className = "gantt-bar";
    bar.style.backgroundColor = color.bg;
    bar.style.borderColor = color.border;
    bar.style.color = color.text;

    // Start bar earlier and stretch it to the deadline
    const durationDays = 30 + Math.floor(Math.random() * 40); // 30-70 day duration
    const startDay = Math.max(0, diffDays - durationDays);
    const leftPct = (startDay / 365) * 100;
    const widthPct = Math.max(5, (durationDays / 365) * 100);

    bar.style.left = `${leftPct}%`;
    bar.style.width = `${widthPct}%`;
    bar.textContent = tarefa.titulo.substring(0, 18);
    bar.dataset.ganttTaskId = tarefa.id;

    timeline.append(bar);
    row.append(name, timeline);
    ganttBody.append(row);
  });
}

/* ─── Status bar summary ─── */
export function renderizarResumo(visiveisCount, totalTarefas, estado, el) {
  if (!el) return;
  el.textContent = `V: ${visiveisCount} / T: ${totalTarefas}`;
}

/* ─── Install card flip + cross-highlighting events ─── */
export function instalarEventosDoQuadro(quadro) {
  // Card flip on button click
  quadro.addEventListener("click", (e) => {
    if (!(e.target instanceof Element)) return;
    const btn = e.target.closest('button[data-acao="flip"]');
    if (!btn || !quadro.contains(btn)) return;
    const cartao = btn.closest(".cartao");
    if (cartao) cartao.classList.toggle("flipped");
  });

  // Kanban card → highlight Gantt bar
  quadro.addEventListener("mouseover", (e) => {
    const c = e.target.closest(".cartao-container");
    if (c) {
      const bar = document.querySelector(`[data-gantt-task-id="${c.dataset.tarefaId}"]`);
      if (bar) bar.classList.add("highlight");
    }
  });
  quadro.addEventListener("mouseout", (e) => {
    const c = e.target.closest(".cartao-container");
    if (c) {
      const bar = document.querySelector(`[data-gantt-task-id="${c.dataset.tarefaId}"]`);
      if (bar) bar.classList.remove("highlight");
    }
  });

  // Gantt bar → highlight Kanban card
  const ganttBody = document.getElementById("gantt-body");
  if (ganttBody) {
    ganttBody.addEventListener("mouseover", (e) => {
      const bar = e.target.closest(".gantt-bar");
      if (bar) {
        const card = document.querySelector(`.cartao-container[data-tarefa-id="${bar.dataset.ganttTaskId}"] .cartao`);
        if (card) card.classList.add("highlight");
      }
    });
    ganttBody.addEventListener("mouseout", (e) => {
      const bar = e.target.closest(".gantt-bar");
      if (bar) {
        const card = document.querySelector(`.cartao-container[data-tarefa-id="${bar.dataset.ganttTaskId}"] .cartao`);
        if (card) card.classList.remove("highlight");
      }
    });
  }
}
