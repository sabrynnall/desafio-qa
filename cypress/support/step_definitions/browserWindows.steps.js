import { When, Then } from '@badeball/cypress-cucumber-preprocessor';
import browserWindowsPage from '../pages/browserWindows.page';

When('clico no botão New Window', () => {
  browserWindowsPage.clicarEmNovaJanela();
});

Then('uma nova janela deve ser aberta com a mensagem {string}', (mensagem) => {
  browserWindowsPage.validarNovaJanelaAberta(mensagem);
});

Then('fecho a nova janela', () => {
  browserWindowsPage.fecharNovaJanela();
});
