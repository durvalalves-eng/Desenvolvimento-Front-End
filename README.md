# Quadro Acadêmico

Gerenciador de tarefas de projetos acadêmicos desenvolvido na disciplina de Desenvolvimento Frontend — 2026.2.

## Conteúdos aplicados

- **Aula 2 — HTML semântico e acessibilidade:** landmarks, seções nomeadas, cartões com `article`, hierarquia de cabeçalhos, rótulos de formulário e navegação por teclado.
- **Aula 3 — CSS:** cascata, `border-box`, unidades relativas, contraste e propriedades personalizadas.
- **Aula 4 — Layout:** Grid no quadro, Flexbox nas colunas e nos cartões, `gap`, `min-width: 0`, truncamento e estratégia mobile-first.
- **Aula 5 — JavaScript no navegador:** dados em array, `filter`, `map`, criação segura com `textContent`, `replaceChildren`, delegação de eventos e módulos ES.

## Estrutura

```text
.
├── index.html
├── styles.css
└── js
    ├── app.js
    ├── dados.js
    └── renderizacao.js
```

## Como executar

Como o projeto utiliza módulos ES, execute-o por um servidor HTTP local. Uma opção no VS Code é abrir o `index.html` com a extensão Live Server.

Também é possível usar Python na raiz do projeto:

```powershell
py -m http.server 8000
```

Depois, acesse `http://localhost:8000` no navegador.

Ao selecionar **Ver detalhes**, o objeto completo da tarefa é exibido no console do navegador, conforme a prática de delegação de eventos da aula 5.

**Autor:** Durval Alves  
**Disciplina:** Desenvolvimento Frontend — 2026.2  
**Professora:** Marianne Lacerda Dutra Theodoro
