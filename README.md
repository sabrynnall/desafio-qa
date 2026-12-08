<h1 align="center">Desafio QA: automação de API e frontend do DemoQA</h1>

<p align="center">
  <a href="https://github.com/sabrynnall/desafio-qa/actions/workflows/cypress.yml">
    <img src="https://github.com/sabrynnall/desafio-qa/actions/workflows/cypress.yml/badge.svg" alt="Status dos testes no GitHub Actions">
  </a>
  <img src="https://img.shields.io/badge/Cypress-16-69D3A7?logo=cypress&logoColor=white" alt="Cypress">
  <img src="https://img.shields.io/badge/Cucumber-BDD-23D96C?logo=cucumber&logoColor=white" alt="Cucumber">
  <img src="https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript">
</p>

Automação de testes do desafio técnico de QA, cobrindo a **API do Book Store** e cinco fluxos do **frontend** do [demoqa.com](https://demoqa.com). Os cenários são escritos em **BDD (Gherkin, em português)** e a automação segue o padrão **Page Objects**.

## Documentos
* [Plano de testes e bugs encontrados](docs/plano-de-testes.md)

## Tecnologias
| Ferramenta | Para que serve aqui |
|---|---|
| [Cypress](https://www.cypress.io/) | Executa os testes de API (`cy.request`) e de interface no navegador |
| [Cucumber](https://github.com/badeball/cypress-cucumber-preprocessor) | Permite escrever os cenários em Gherkin (Dado / Quando / Então) e liga cada frase ao código |
| [esbuild](https://esbuild.github.io/) | Empacota os arquivos `.feature` e os steps para o Cypress conseguir executá-los |
| [Faker](https://fakerjs.dev/) | Gera dados aleatórios (usuários, estudantes, funcionários) a cada execução |
| [GitHub Actions](https://docs.github.com/actions) | Roda a suíte a cada push e publica o relatório |

## Como rodar na sua máquina

**Pré-requisitos:** [Node.js](https://nodejs.org/) 20 ou superior e Git.

```bash
git clone https://github.com/sabrynnall/desafio-qa.git
cd desafio-qa
npm install
```

| Comando | O que faz |
|---|---|
| `npm test` | Roda a suíte inteira, sem abrir o navegador |
| `npm run test:api` | Roda só os testes de API |
| `npm run test:front` | Roda só os testes de frontend |
| `npm run test:chrome` | Roda a suíte inteira no Chrome |
| `npm run cy:open` | Abre o Cypress no modo interativo, para acompanhar cada passo na tela |

### Relatório HTML
Ao final de cada execução, o Cucumber gera o relatório em **`reports/cucumber-report.html`**. Abra o arquivo no navegador para ver cada cenário, cada passo e o tempo de execução, com filtros para os que passaram e os que falharam.

## Rodar no GitHub Actions
A suíte roda **sozinha a cada push** na `main` e em pull requests. Para rodar manualmente:
1. No repositório, abra a aba **Actions** e clique em **Cypress** na barra lateral.
2. Clique em **Run workflow**, escolha a branch `main` e confirme.
3. Ao terminar, abra a execução e, em **Artifacts**, baixe o **`relatorio-cucumber`**. Se algum teste falhar, as capturas de tela ficam em **`cypress-screenshots`**.

## Arquitetura
```
cypress/
  e2e/                     O QUE é testado: cenários em Gherkin
    api/                   bookstore.feature
    frontend/              um .feature por tela do desafio
    smoke/                 teste mínimo de que o site está no ar
  support/
    step_definitions/      COMO cada frase vira ação e validação
    pages/                 Page Objects: seletores e ações de cada tela
    api/                   camada de serviço: as requisições da API, sem validações
    factories/             geradores de dados aleatórios (Faker)
    e2e.js                 configurações globais (erros e anúncios do site)
  fixtures/                arquivo usado no upload do Practice Form
docs/
  plano-de-testes.md       escopo, estratégia e bugs encontrados
```

**Quem chama quem:** o `.feature` descreve o cenário → o **step** correspondente orquestra e valida → o **Page Object** (frontend) ou o **service** (API) executa as ações. Os steps de navegação (abrir o site, escolher o card, clicar no submenu) são compartilhados por todas as telas.

## Cobertura do desafio
| Desafio | Cenário | Decisão técnica |
|---|---|---|
| **API Book Store** | [bookstore.feature](cypress/e2e/api/bookstore.feature) | Cria o usuário, gera o token, confere a autorização, aluga 2 livros sorteados e valida os detalhes. O usuário é excluído no final (hook `After`) para não acumular lixo |
| **Practice Form** | [practiceForm.feature](cypress/e2e/frontend/practiceForm.feature) | Todos os campos com dados aleatórios, inclusive data pelo calendário, matérias, estado e cidade. Upload de um `.txt` versionado no projeto. O popup é validado campo a campo |
| **Browser Windows** | [browserWindows.feature](cypress/e2e/frontend/browserWindows.feature) | O Cypress não controla uma segunda janela, então o `window.open` é interceptado com `cy.stub`: o teste valida que a janela seria aberta e visita a página dela |
| **Web Tables** | [webTables.feature](cypress/e2e/frontend/webTables.feature) | Criar, editar e excluir um registro, localizado pelo e-mail (único). **Bônus:** 12 registros criados a partir de uma tabela do Cucumber e todos excluídos |
| **Progress Bar** | [progressBar.feature](cypress/e2e/frontend/progressBar.feature) | O relógio da página é controlado com `cy.clock`/`cy.tick`: a barra para sempre em 20%, sem depender da velocidade da máquina. Também valida que ela realmente parou, completa e reseta |
| **Sortable** | [sortable.feature](cypress/e2e/frontend/sortable.feature) | A lista já começa ordenada, então primeiro ela é **embaralhada** arrastando e só depois ordenada. Arrastar e soltar com eventos nativos do HTML5, nas abas List e Grid |

## Bugs encontrados
Detalhes, passos para reproduzir e evidências no [plano de testes](docs/plano-de-testes.md#bugs-encontrados).

| ID | Bug | Severidade |
|---|---|---|
| BUG-01 | O botão **Close** do popup do Practice Form não fecha o popup (erro de JavaScript no console) | Baixa |
| BUG-02 | Excluir **um** registro no Web Tables apaga **todos** os registros cadastrados na sessão | Alta |
| BUG-03 | No Web Tables, registros com dados longos deixam os botões Edit/Delete embaixo da coluna de anúncios | Média |

A automação contorna os três sem esconder o problema: cada contorno está comentado no código e aponta para o bug correspondente.
