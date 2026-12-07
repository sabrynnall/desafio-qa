// Page Object do menu lateral, que aparece em todas as páginas internas.
// Fica separado porque é compartilhado por todos os fluxos do frontend.

class MenuLateral {
  seletores = {
    itemDoMenu: '.left-pannel .menu-list li',
  };

  clicarSubmenu(nome) {
    cy.contains(this.seletores.itemDoMenu, nome).click();
  }
}

export default new MenuLateral();
