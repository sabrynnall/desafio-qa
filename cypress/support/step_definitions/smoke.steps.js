import { Then } from '@badeball/cypress-cucumber-preprocessor';
import homePage from '../pages/home.page';

Then('devo ver o card {string}', (nomeDoCard) => {
  homePage.cardDaCategoria(nomeDoCard).should('be.visible');
});
