# Quadro Acadêmico

Gerenciador de tarefas de projetos acadêmicos desenvolvido na disciplina de Desenvolvimento Frontend — 2026.2.

**Aplicação publicada:** [https://durvalalves-eng.github.io/Desenvolvimento-Front-End/](https://durvalalves-eng.github.io/Desenvolvimento-Front-End/)

---

## Conteúdos aplicados

- **Aula 2 — HTML semântico e acessibilidade:** landmarks, seções nomeadas, cartões com `article`, hierarquia de cabeçalhos, rótulos de formulário associados e navegação completa por teclado.
- **Aula 3 — CSS:** cascata, `border-box`, unidades relativas, contraste de cores e propriedades personalizadas com padrão OKLCH.
- **Aula 4 — Layout:** Grid no quadro Kanban, Flexbox nas colunas e nos cartões, espaçamento consistente (`gap`), `min-width: 0`, truncamento de texto e estratégia mobile-first (sem rolagem horizontal a 320 px).
- **Aula 5 — JavaScript no navegador:** dados em array, `filter`, `map`, criação segura com `textContent`, `replaceChildren()`, delegação de eventos e arquitetura de módulos ES.
- **Aula 6 — Requisições e assincronismo (E3):** consumo assíncrono via Fetch API (`carregarTarefas`) a partir de `dados.json`, tratando estados de carregamento, sucesso, erro HTTP/rede e origem vazia.
- **Aula 7 — Estado da interface sem framework (E4):**
  - **Estado único canônico:** fonte única da verdade (`tarefas`, `busca`, `status`, `prioridade`, `ordenacao`, `carregamento`, `erro`).
  - **Derivação pura (seletor):** função `selecionarTarefas(estado)` que combina busca, status, prioridade e ordenação por prazo sem gerar cópias concorrentes permanentes e sem mutar `estado.tarefas`.
  - **Ciclo unidirecional:** Interação $\rightarrow$ Evento $\rightarrow$ Atualização do estado $\rightarrow$ Derivação $\rightarrow$ Renderização sincronizada (`renderizarAplicacao`).
  - **Acessibilidade e feedback dinâmico:** região de anúncio `[data-estado]` com `role="status"` e `aria-live="polite"`, distinguindo carregando, falha, origem vazia, resultado vazio com orientação e contagem `"X de Y tarefas"` sem mover o foco do teclado.
  - **Controles combinados e limpeza:** busca reativa com evento `input`, filtros por status e prioridade via rádios, ordenação por prazo via select e botão "Limpar filtros" que restaura estado e controles visuais.
  - **Desafio opcional:** sincronização bidirecional dos critérios de busca, filtros e ordenação na barra de endereços via `URLSearchParams`.

---

## Estrutura

```text
.
├── dados.json
├── index.html
├── styles.css
└── js
    ├── app.js
    ├── dados.js
    └── renderizacao.js
```

---

## Como executar

Como o projeto utiliza módulos ES e requisições Fetch locais (`dados.json`), execute-o por um servidor HTTP local.

### Opção 1: Live Server (VS Code)
Abra o arquivo `index.html` e selecione **Open with Live Server**.

### Opção 2: Python (Terminal)
Na raiz do projeto, execute:

```powershell
py -m http.server 8000
```

Depois, acesse `http://localhost:8000` no navegador.

---

## Práticas e Verificações em DevTools

Para validação das etapas da Aula 7 (Slides 9 e 16), o módulo principal expõe no escopo global:
- `window.estado`: objeto canônico de estado.
- `window.selecionarTarefas`: função de derivação pura.
- `window.renderizarAplicacao`: função de sincronização da tela.

Ao acionar **Ver detalhes** em qualquer cartão, o objeto da tarefa é impresso no console por delegação de eventos instalada no quadro raiz.

---

**Autor:** Durval Alves  
**Disciplina:** Desenvolvimento Frontend — 2026.2  
**Professora:** Marianne Lacerda Dutra Theodoro  
