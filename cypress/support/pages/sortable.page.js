// Page Object da tela Interactions > Sortable.
//
// A tela usa a biblioteca react-dnd, que escuta os eventos NATIVOS de
// arrastar do navegador (dragstart, dragenter, dragover, drop, dragend).
// O Cypress não tem um comando "arrastar"; por isso disparamos esses
// eventos com .trigger(), na mesma ordem em que o navegador dispararia.
//
// A lista já começa em ordem crescente. Por isso o teste primeiro EMBARALHA
// os itens (também arrastando) e só depois os ordena. Sem isso, a validação
// final passaria sem que nenhum item tivesse sido arrastado.

// Os itens são palavras: a ordem crescente é a dos números que elas
// representam, e não a alfabética (que daria Five, Four, Nine, One...).
const ORDEM_CRESCENTE = ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];

class SortablePage {
  seletores = {
    aba: '[role="tab"]',
    // Só os itens da aba visível: List e Grid estão as duas no HTML.
    itens: '.tab-pane.active .list-group-item',
  };

  abrirAba(nome) {
    cy.contains(this.seletores.aba, nome).click().should('have.attr', 'aria-selected', 'true');
  }

  // Lista os textos dos itens, na ordem em que aparecem. Serve só para LER.
  nomesDosItens() {
    return cy.get(this.seletores.itens).then(($itens) => Cypress._.map($itens, 'innerText'));
  }

  // A ordem crescente com a mesma quantidade de itens da aba (List: 6, Grid: 9).
  ordemCrescente() {
    return cy.get(this.seletores.itens).then(($itens) => ORDEM_CRESCENTE.slice(0, $itens.length));
  }

  // Solta o item "origem" perto do canto superior esquerdo do item "destino".
  // Nesse ponto, a tela coloca a origem ANTES do destino.
  arrastar(origem, destino) {
    // O mesmo objeto DataTransfer é usado em todos os eventos, como num
    // arraste de verdade: é nele que o navegador guarda "o que está sendo arrastado".
    const dataTransfer = new DataTransfer();
    // 5 px para dentro do item, e não o canto exato: o primeiro item tem a
    // borda arredondada, e no pixel (0,0) quem aparece é o container da lista.
    const [x, y] = [5, 5];

    cy.contains(this.seletores.itens, origem).trigger('dragstart', { dataTransfer });
    cy.contains(this.seletores.itens, destino)
      .trigger('dragenter', x, y, { dataTransfer })
      .trigger('dragover', x, y, { dataTransfer })
      .trigger('drop', x, y, { dataTransfer });
    cy.contains(this.seletores.itens, origem).trigger('dragend', { dataTransfer });
  }

  // Coloca os itens na ordem pedida, posição por posição: se a posição 0
  // não tem o item certo, arrasta o item certo para lá; depois a posição 1,
  // e assim por diante. As posições anteriores já estão certas, então o
  // item procurado está sempre mais abaixo e é colocado antes do atual.
  organizarNaOrdem(ordemDesejada) {
    ordemDesejada.forEach((nome, posicao) => {
      this.nomesDosItens().then((nomesAtuais) => {
        if (nomesAtuais[posicao] !== nome) {
          this.arrastar(nome, nomesAtuais[posicao]);
        }
        // Espera a tela mostrar o item no lugar antes de ir para a próxima posição.
        cy.get(this.seletores.itens).eq(posicao).should('have.text', nome);
      });
    });
  }

  validarOrdem(ordemEsperada) {
    cy.get(this.seletores.itens).should(($itens) => {
      expect(Cypress._.map($itens, 'innerText')).to.deep.eq(ordemEsperada);
    });
  }
}

export default new SortablePage();
