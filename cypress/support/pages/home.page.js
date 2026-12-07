// Page Object da página inicial do DemoQA.
// Concentra os seletores e as ações da home: se o HTML mudar,
// o ajuste é feito só aqui.

class HomePage {
  seletores = {
    tituloDoCard: '.card h5',
  };

  visitar() {
    cy.visit('/');
  }

  escolherCategoria(nome) {
    cy.contains(this.seletores.tituloDoCard, nome).click();
  }

  cardDaCategoria(nome) {
    return cy.contains(this.seletores.tituloDoCard, nome);
  }
}

export default new HomePage();
