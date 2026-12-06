import { Given, Then } from '@badeball/cypress-cucumber-preprocessor';

Given('que acesso a página inicial do DemoQA', () => {
  cy.visit('/');
});

Then('devo ver o card {string}', (nomeDoCard) => {
  cy.contains('h5', nomeDoCard).should('be.visible');
});
