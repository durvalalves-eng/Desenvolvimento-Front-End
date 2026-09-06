import { tarefas } from "./dados.js";
import { instalarEventosDoQuadro, renderizarTarefas } from "./renderizacao.js";

const quadro = document.querySelector("[data-quadro]");
const estado = document.querySelector("[data-estado]");

if (!quadro || !estado) {
  throw new Error("Elementos necessários para iniciar o quadro não foram encontrados.");
}

renderizarTarefas(tarefas, quadro);
instalarEventosDoQuadro(quadro, tarefas);
estado.textContent = `${tarefas.length} tarefas carregadas.`;
