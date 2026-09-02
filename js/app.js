import { renderizarTarefas, renderizarEstado, instalarEventosDoQuadro } from './renderizacao.js';

const quadro = document.querySelector("[data-quadro]");
const parEstado = document.querySelector("[data-estado]");

async function iniciarAplicacao() {
  if (!quadro || !parEstado) return;

  // ESTADO 1: Carregando
  renderizarEstado("carregando", parEstado);

  try {
    // Busca na rede (fetch)
    const resposta = await fetch("./dados.json");

    // Tratamento de falha de protocolo (ex: erro 404)
    if (!resposta.ok) {
      throw new Error(`Erro HTTP: ${resposta.status}`);
    }

    // Processa JSON (segunda etapa assíncrona)
    const documento = await resposta.json();
    const tarefas = documento.tarefas;

    // ESTADO 2 e 3: Vazio ou Sucesso
    if (!tarefas || tarefas.length === 0) {
      renderizarEstado("vazio", parEstado);
    } else {
      renderizarEstado("sucesso", parEstado);
      renderizarTarefas(tarefas, quadro);
      
      // Instala os eventos uma única vez (delegação)
      instalarEventosDoQuadro(quadro);
    }

  } catch (erro) {
    // ESTADO 4: Erro (pode ser sintaxe do json ou falha de rede)
    renderizarEstado("erro", parEstado, erro.message);
    console.error(erro);
  }
}

// Inicia o app
iniciarAplicacao();