import { When, Then } from '@badeball/cypress-cucumber-preprocessor';
import progressBarPage from '../pages/progressBar.page';

When('inicio a barra de progresso', () => {
  progressBarPage.controlarRelogio();
  progressBarPage.iniciar();
});

When('paro a barra em {int}%', (porcentagem) => {
  progressBarPage.avancarAte(porcentagem);
  progressBarPage.parar();
});

Then('o valor da barra deve ser menor ou igual a {int}%', (limite) => {
  progressBarPage.validarValorNoMaximo(limite);
});

Then('a barra deve continuar parada', () => {
  // Guarda o valor, deixa o tempo passar e confere que nada mudou.
  progressBarPage.valorAtual().then((valorAoParar) => {
    progressBarPage.deixarTempoPassar(20);
    progressBarPage.validarValor((valor) => expect(valor).to.eq(valorAoParar));
  });
});

When('retomo a barra até ela completar', () => {
  progressBarPage.iniciar();
  progressBarPage.avancarAte(100);
});

Then('a barra deve chegar a 100%', () => {
  progressBarPage.validarCompleta();
});

When('reseto a barra', () => {
  progressBarPage.resetar();
});

Then('a barra deve voltar para 0%', () => {
  progressBarPage.validarZerada();
});
