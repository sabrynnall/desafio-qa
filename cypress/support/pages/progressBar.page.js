// Page Object da tela Widgets > Progress Bar.
//
// A barra sobe 1% a cada 100 ms (medido na tela: de 0% a 100% em ~10 s).
// Em vez de esperar o tempo real passar e torcer para clicar em Stop na
// hora certa, controlamos o relógio da página com cy.clock(): o tempo só
// anda quando mandamos (cy.tick). Assim paramos a barra sempre no mesmo
// ponto, e o teste não depende da velocidade da máquina nem da rede.
// Isso vale para todos os steps: só a tela (a aba do site) fica com o
// relógio congelado; os tempos de espera do próprio Cypress continuam normais.

const MS_POR_PONTO = 100;

class ProgressBarPage {
  seletores = {
    barra: '#progressBar [role="progressbar"]',
    botaoStartStop: '#startStopButton',
    botaoReset: '#resetButton',
  };

  // Precisa vir ANTES do clique em Start: o setInterval da barra é criado
  // no clique e só fica sob nosso controle se o relógio já estiver trocado.
  controlarRelogio() {
    cy.clock();
  }

  iniciar() {
    cy.get(this.seletores.botaoStartStop).should('have.text', 'Start').click();
    cy.get(this.seletores.botaoStartStop).should('have.text', 'Stop');
  }

  // Avança o relógio de 100 em 100 ms. Um cy.tick grande (ex.: 2000 ms)
  // dispara todos os "tiques" de uma vez, sem a tela se atualizar entre
  // eles, e a barra sobe só 1 ponto. Com um tick por ponto, o React
  // redesenha a barra entre um e outro, como no tempo real.
  deixarTempoPassar(pontos) {
    Cypress._.times(pontos, () => cy.tick(MS_POR_PONTO));
  }

  // Avança até a barra chegar no valor desejado, lendo o valor a cada passo.
  avancarAte(alvo) {
    this.valorAtual().then((valor) => {
      if (valor < alvo) {
        cy.tick(MS_POR_PONTO);
        // Espera a tela mostrar o novo valor antes do próximo passo; senão
        // poderíamos ler o valor antigo e avançar um ponto a mais.
        this.validarValor((novoValor) => expect(novoValor).to.be.gt(valor));
        this.avancarAte(alvo);
      }
    });
  }

  parar() {
    cy.get(this.seletores.botaoStartStop).should('have.text', 'Stop').click();
    cy.get(this.seletores.botaoStartStop).should('have.text', 'Start');
  }

  // Lê o valor numérico da barra (aria-valuenow), e não o texto "20%".
  // Serve só para LER: o .then() não é repetido pelo Cypress, então um
  // .should() colocado depois dele conferiria sempre o primeiro valor lido.
  valorAtual() {
    return cy.get(this.seletores.barra).invoke('attr', 'aria-valuenow').then(Number);
  }

  // Para VALIDAR: o .should() com função fica logo depois do .invoke(), que
  // o Cypress repete até a verificação passar ou o tempo acabar.
  validarValor(verificacao) {
    cy.get(this.seletores.barra)
      .invoke('attr', 'aria-valuenow')
      .should((valor) => verificacao(Number(valor)));
  }

  validarValorNoMaximo(limite) {
    this.validarValor((valor) => {
      expect(valor, 'a barra andou').to.be.gt(0);
      expect(valor, `a barra parou até ${limite}%`).to.be.lte(limite);
    });
  }

  validarCompleta() {
    cy.get(this.seletores.barra)
      .should('have.attr', 'aria-valuenow', '100')
      .and('have.text', '100%')
      .and('have.class', 'bg-success');
    // Ao completar, o botão Start/Stop é trocado pelo botão Reset.
    cy.get(this.seletores.botaoStartStop).should('not.exist');
    cy.get(this.seletores.botaoReset).should('be.visible');
  }

  resetar() {
    cy.get(this.seletores.botaoReset).click();
  }

  validarZerada() {
    cy.get(this.seletores.barra)
      .should('have.attr', 'aria-valuenow', '0')
      .and('have.text', '0%');
    cy.get(this.seletores.botaoStartStop).should('have.text', 'Start');
  }
}

export default new ProgressBarPage();
