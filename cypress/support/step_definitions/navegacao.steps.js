// Steps de navegação, compartilhados por todos os fluxos do frontend:
// abrir a home, escolher uma categoria e clicar num submenu.

import { Given, When } from '@badeball/cypress-cucumber-preprocessor';
import homePage from '../pages/home.page';
import menuLateral from '../pages/menuLateral.page';

Given('que acesso a página inicial do DemoQA', () => {
  homePage.visitar();
});

When('escolho a opção {string} na página inicial', (categoria) => {
  homePage.escolherCategoria(categoria);
});

When('clico no submenu {string}', (submenu) => {
  menuLateral.clicarSubmenu(submenu);
});
