import './commands';

// O DemoQA carrega scripts de anúncios que às vezes lançam erros de JavaScript
// que não têm relação com o que estamos testando. Sem isto, o Cypress falharia
// o teste por causa de um erro do site, e não da nossa automação.
Cypress.on('uncaught:exception', () => false);
