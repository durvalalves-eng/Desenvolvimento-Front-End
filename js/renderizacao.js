export function renderizarEstado(estado, elementoStatus, mensagem = "") {
  const mensagens = {
    carregando: "Carregando tarefas...",
    vazio: "Nenhuma tarefa encontrada.",
    sucesso: "Tarefas carregadas com sucesso.",
    erro: `Erro ao carregar o quadro: ${mensagem}`
  };
  
  elementoStatus.textContent = mensagens[estado];
}

export function renderizarTarefas(tarefas, quadro) {
  const listas = {
    "a-fazer": [],
    "em-andamento": [],
    "em-revisao": [],
    "concluida": []
  };

  // Separação de tarefas e criação de nós segura
  tarefas.forEach(tarefa => {
    const li = document.createElement("li");
    
    const titulo = document.createElement("h4");
    titulo.textContent = tarefa.titulo;
    
    const responsavel = document.createElement("p");
    responsavel.textContent = tarefa.responsavel;
    
    const btnDetalhes = document.createElement("button");
    btnDetalhes.textContent = "Ver detalhes";
    btnDetalhes.classList.add("btn-detalhes");
    
    // Armazena dados de identificação usando dataset para resgate no evento
    btnDetalhes.dataset.idTarefa = tarefa.id; 
    
    li.append(titulo, responsavel, btnDetalhes);
    
    if(listas[tarefa.status]) {
      listas[tarefa.status].push(li);
    }
  });

  // Atualização eficiente do DOM, sem duplicar renderização
  for (const status in listas) {
    const ul = quadro.querySelector(`[data-lista-status="${status}"]`);
    if (ul) {
      ul.replaceChildren(...listas[status]); 
    }
  }
}

export function instalarEventosDoQuadro(quadro) {
  // Delegação de eventos no elemento ancestral estável
  quadro.addEventListener("click", (event) => {
    // Identifica se o clique se originou de um botão de detalhes
    const botaoClicado = event.target.closest(".btn-detalhes");
    
    if (botaoClicado) {
      const id = botaoClicado.dataset.idTarefa;
      console.log(`Abrindo detalhes da tarefa ID: ${id}`);
    }
  });
}