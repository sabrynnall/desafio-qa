// Page Object da tela Alerts, Frame & Windows > Browser Windows.
//
// O Cypress controla apenas UMA aba/janela do navegador. Por isso não
// dá para "trocar" para a janela nova como no Selenium. A estratégia é:
//   1. espionar (stub) a função window.open antes do clique;
//   2. confirmar que o site pediu para abrir uma nova janela, e com qual URL;
//   3. abrir essa URL na própria aba do Cypress para validar o conteúdo;
//   4. "fechar" a janela voltando para a página anterior.

class BrowserWindowsPage {
  seletores = {
    botaoNovaJanela: '#windowButton',
    tituloDaJanela: '#sampleHeading',
  };

  clicarEmNovaJanela() {
    cy.window().then((janela) => {
      cy.stub(janela, 'open').as('abrirJanela');
    });
    cy.get(this.seletores.botaoNovaJanela).click();
  }

  validarNovaJanelaAberta(mensagemEsperada) {
    cy.get('@abrirJanela')
      .should('have.been.calledOnce')
      .and('have.been.calledWith', '/sample', '_blank');

    cy.get('@abrirJanela').then((abrirJanela) => {
      const urlDaNovaJanela = abrirJanela.firstCall.args[0];
      cy.visit(urlDaNovaJanela);
    });

    cy.get(this.seletores.tituloDaJanela).should('have.text', mensagemEsperada);
  }

  fecharNovaJanela() {
    cy.go('back');
    cy.location('pathname').should('eq', '/browser-windows');
  }
}

export default new BrowserWindowsPage();
