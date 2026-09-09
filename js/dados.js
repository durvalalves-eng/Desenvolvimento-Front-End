export async function carregarTarefas(caminho = "./dados.json") {
  const resposta = await fetch(caminho);
  if (!resposta.ok) {
    throw new Error(`Erro ao carregar dados: ${resposta.status} ${resposta.statusText}`);
  }
  const dados = await resposta.json();
  return Array.isArray(dados) ? dados : (dados.tarefas ?? []);
}

export const tarefas = [
  {
    id: "t1",
    projeto: "Quadro Acadêmico",
    titulo: "Garantir navegação completa por teclado em todos os controles",
    descricao: "Verificar a ordem do foco e os rótulos dos filtros.",
    status: "a-fazer",
    prioridade: "alta",
    responsavel: "Durval Alves",
    prazo: "2026-09-10"
  },
  {
    id: "t2",
    projeto: "Documentação",
    titulo: "Revisar instruções de execução do projeto",
    descricao: "Atualizar o documento com a estrutura atual dos módulos.",
    status: "a-fazer",
    prioridade: "baixa",
    responsavel: "Equipe Frontend",
    prazo: "2026-09-14"
  },
  {
    id: "t3",
    projeto: "Quadro Acadêmico",
    titulo: "Implementar cartões a partir do array de tarefas",
    descricao: "Criar elementos semânticos usando a API DOM.",
    status: "em-andamento",
    prioridade: "alta",
    responsavel: "Durval Alves",
    prazo: "2026-09-08"
  },
  {
    id: "t4",
    projeto: "Interface responsiva",
    titulo: "Ajustar o quadro para telas estreitas",
    descricao: "Confirmar que não existe rolagem horizontal em 320 px.",
    status: "em-andamento",
    prioridade: "media",
    responsavel: "Equipe Frontend",
    prazo: "2026-09-09"
  },
  {
    id: "t5",
    projeto: "Acessibilidade",
    titulo: "Testar contraste e indicador de foco",
    descricao: "Conferir os pares de cores e navegar somente com Tab.",
    status: "em-revisao",
    prioridade: "media",
    responsavel: "Durval Alves",
    prazo: "2026-09-11"
  },
  {
    id: "t6",
    projeto: "Estrutura HTML",
    titulo: "Definir regiões e hierarquia de cabeçalhos",
    descricao: "Organizar landmarks, seções e títulos sem pular níveis.",
    status: "concluida",
    prioridade: "alta",
    responsavel: "Durval Alves",
    prazo: "2026-09-05"
  },
  {
    id: "t7",
    projeto: "Sistema visual",
    titulo: "Criar propriedades personalizadas de cores e espaçamento",
    descricao: "Centralizar os valores reutilizados na raiz do CSS.",
    status: "concluida",
    prioridade: "baixa",
    responsavel: "Equipe Frontend",
    prazo: "2026-09-04"
  },
  {
    id: "t8",
    projeto: "Layout",
    titulo: "Combinar Grid no quadro e Flexbox nas colunas",
    descricao: "Usar cada modelo de layout conforme sua dimensionalidade.",
    status: "em-revisao",
    prioridade: "media",
    responsavel: "Durval Alves",
    prazo: "2026-09-12"
  }
];
