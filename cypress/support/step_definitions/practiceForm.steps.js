import { When, Then, Before } from '@badeball/cypress-cucumber-preprocessor';
import practiceFormPage from '../pages/practiceForm.page';
import { gerarEstudante } from '../factories/estudante.factory';

// Guarda o estudante gerado para o step de validação conferir
// se o popup mostra exatamente os dados que foram preenchidos.
let contexto = {};

Before({ tags: '@practiceForm' }, () => {
  contexto = {};
});

When('preencho todo o formulário com dados aleatórios', () => {
  contexto.estudante = gerarEstudante();
  practiceFormPage.preencherFormulario(contexto.estudante);
});

When('envio o formulário', () => {
  practiceFormPage.enviar();
});

Then('um popup de confirmação deve ser exibido com os dados enviados', () => {
  practiceFormPage.validarPopupDeConfirmacao(contexto.estudante);
});

Then('fecho o popup', () => {
  practiceFormPage.fecharPopup();
});
