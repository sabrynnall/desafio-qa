import './commands';

// O DemoQA carrega scripts de anúncios que às vezes lançam erros de JavaScript
// que não têm relação com o que estamos testando. Sem isto, o Cypress falharia
// o teste por causa de um erro do site, e não da nossa automação.
Cypress.on('uncaught:exception', () => false);

// A coluna de anúncios da direita fica POR CIMA do conteúdo quando ele é mais
// largo que o espaço reservado. No Web Tables, um registro com nome e e-mail
// longos alarga a tabela e o botão Delete vai parar embaixo dela (BUG-03 em
// docs/plano-de-testes.md). Os anúncios já são bloqueados (blockHosts) por não
// fazerem parte do que testamos; aqui escondemos também a coluna que os abriga.
// :has() seleciona a coluna que CONTÉM a seção de anúncios, sem afetar as demais.
Cypress.on('window:load', (janela) => {
  const estilo = janela.document.createElement('style');
  estilo.textContent = '.col-md-3:has(#RightSide_Advertisement) { display: none !important; }';
  janela.document.head.appendChild(estilo);
});
