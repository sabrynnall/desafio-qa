describe('Exemplo', () => {
  it('abre a página inicial', () => {
    cy.visit('/');
    cy.contains('Kitchen Sink').should('be.visible');
  });
});
