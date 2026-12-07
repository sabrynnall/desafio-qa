import { When, Then, Before } from '@badeball/cypress-cucumber-preprocessor';
import sortablePage from '../pages/sortable.page';

// contexto.ordemEmbaralhada -> a ordem aleatória montada antes de ordenar
let contexto = {};

Before({ tags: '@sortable' }, () => {
  contexto = {};
});

When('abro a aba {string}', (aba) => {
  sortablePage.abrirAba(aba);
});

When('embaralho os itens arrastando-os', () => {
  sortablePage.ordemCrescente().then((ordemCrescente) => {
    // Sorteia uma ordem; se por acaso sair a crescente, sorteia de novo.
    let ordemEmbaralhada;
    do {
      ordemEmbaralhada = Cypress._.shuffle(ordemCrescente);
    } while (Cypress._.isEqual(ordemEmbaralhada, ordemCrescente));

    contexto.ordemEmbaralhada = ordemEmbaralhada;
    cy.log(`Ordem sorteada: ${ordemEmbaralhada.join(', ')}`);
    sortablePage.organizarNaOrdem(ordemEmbaralhada);
  });
});

Then('os itens devem aparecer na ordem embaralhada', () => {
  sortablePage.validarOrdem(contexto.ordemEmbaralhada);
});

When('arrasto os itens até ficarem em ordem crescente', () => {
  sortablePage.ordemCrescente().then((ordemCrescente) => {
    sortablePage.organizarNaOrdem(ordemCrescente);
  });
});

Then('os itens devem estar em ordem crescente', () => {
  sortablePage.ordemCrescente().then((ordemCrescente) => {
    sortablePage.validarOrdem(ordemCrescente);
  });
});
