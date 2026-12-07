// Page Object da tela Elements > Web Tables.
//
// Cada registro é encontrado pelo E-MAIL, que é único, e não pela
// posição na tabela ("terceira linha") nem pelo id do botão ("edit-record-4"):
// a posição muda quando registros entram ou saem, e o id depende de
// quantos registros já existiam.
//
// Antes de procurar uma linha, usamos a caixa de busca do site. Assim o
// registro aparece mesmo que esteja na página 2 da paginação (a tabela
// mostra só 10 linhas por página).

const COLUNAS = ['nome', 'sobrenome', 'idade', 'email', 'salario', 'departamento'];

class WebTablesPage {
  seletores = {
    botaoAdicionar: '#addNewRecordButton',
    campoBusca: '#searchBox',
    linhasDaTabela: 'table tbody tr',
    popupDoFormulario: '.modal-content',
    botaoEnviar: '#submit',
    botaoEditar: '[title="Edit"]',
    botaoDeletar: '[title="Delete"]',
    campos: {
      nome: '#firstName',
      sobrenome: '#lastName',
      email: '#userEmail',
      idade: '#age',
      salario: '#salary',
      departamento: '#department',
    },
  };

  cadastrar(funcionario) {
    cy.get(this.seletores.botaoAdicionar).click();
    this.preencherFormulario(funcionario);
    this.enviarFormulario();
  }

  editar(emailDoRegistro, novosDados) {
    this.linhaDoRegistro(emailDoRegistro).find(this.seletores.botaoEditar).click();
    this.preencherFormulario(novosDados);
    this.enviarFormulario();
  }

  deletar(emailDoRegistro) {
    this.linhaDoRegistro(emailDoRegistro).find(this.seletores.botaoDeletar).click();
  }

  // Preenche só os campos informados. No cadastro vêm todos; na edição,
  // apenas os que mudaram. O .clear() apaga o valor antigo antes de digitar.
  preencherFormulario(dados) {
    Object.entries(dados).forEach(([campo, valor]) => {
      cy.get(this.seletores.campos[campo]).clear().type(valor);
    });
  }

  enviarFormulario() {
    cy.get(this.seletores.botaoEnviar).click();
    // Se algum campo estivesse inválido, o popup continuaria aberto.
    cy.get(this.seletores.popupDoFormulario).should('not.exist');
  }

  buscar(texto) {
    cy.get(this.seletores.campoBusca).clear().type(texto);
  }

  linhaDoRegistro(email) {
    this.buscar(email);
    return cy.contains(this.seletores.linhasDaTabela, email);
  }

  validarRegistroNaTabela(funcionario) {
    this.linhaDoRegistro(funcionario.email)
      .find('td')
      .then(($celulas) => {
        COLUNAS.forEach((coluna, indice) => {
          expect($celulas.eq(indice).text(), coluna).to.eq(funcionario[coluna]);
        });
      });
  }

  // BUG conhecido do DemoQA (BUG-02 em docs/plano-de-testes.md): excluir
  // QUALQUER registro também apaga todos os registros cadastrados na sessão.
  // Por isso, ao excluir vários, só clicamos em Delete se o registro ainda
  // estiver na tabela. Assim o teste funciona com o bug e também depois
  // que ele for corrigido (aí cada registro será excluído um a um).
  deletarSeExistir(email) {
    this.buscar(email);
    cy.get('table tbody').then(($corpoDaTabela) => {
      if ($corpoDaTabela.text().includes(email)) {
        this.deletar(email);
      } else {
        cy.log(`${email} já tinha sido removido (efeito do BUG-02)`);
      }
    });
  }

  validarRegistroAusente(email) {
    this.buscar(email);
    cy.contains(this.seletores.linhasDaTabela, email).should('not.exist');
  }
}

export default new WebTablesPage();
