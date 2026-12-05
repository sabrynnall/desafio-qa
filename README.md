# Desafio QA

Testes automatizados com [Cypress](https://www.cypress.io/) para o desafio técnico de QA.

## Pré-requisitos
- Node.js 18 ou superior

## Como rodar
```bash
npm install
npm run cy:open   # modo interativo
npm test          # modo headless
```

## Estrutura
```
cypress/
  e2e/        # especificações de teste (*.cy.js)
  fixtures/   # massa de dados
  support/    # comandos customizados
docs/
  plano-de-testes.md
```

## CI
Os testes rodam no GitHub Actions a cada push na `main` e em pull requests.
