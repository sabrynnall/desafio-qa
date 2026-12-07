// Page Object da tela Forms > Practice Form.
// Cada campo do formulário tem a sua própria função, e preencherFormulario()
// chama todas na ordem. Os campos "especiais" (data, matérias, estado e
// cidade) são componentes React e não um <input> comum, por isso
// cada um tem uma estratégia própria, explicada nos comentários.

const MESES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

class PracticeFormPage {
  seletores = {
    nome: '#firstName',
    sobrenome: '#lastName',
    email: '#userEmail',
    celular: '#userNumber',
    dataNascimento: '#dateOfBirthInput',
    seletorDeMes: '.react-datepicker__month-select',
    seletorDeAno: '.react-datepicker__year-select',
    materiasInput: '#subjectsInput',
    materiasContainer: '#subjectsContainer',
    labelDosHobbies: 'label[for^="hobbies-checkbox"]',
    upload: '#uploadPicture',
    endereco: '#currentAddress',
    estado: '#state',
    cidade: '#city',
    opcaoDoSelect: '[id*="-option-"]',
    botaoEnviar: '#submit',
    popup: '.modal-content',
    tituloDoPopup: '#example-modal-sizes-title-lg',
    celulaDaTabela: '.modal-body td',
    botaoFecharPopup: '#closeLargeModal',
  };

  preencherFormulario(estudante) {
    cy.get(this.seletores.nome).type(estudante.nome);
    cy.get(this.seletores.sobrenome).type(estudante.sobrenome);
    cy.get(this.seletores.email).type(estudante.email);
    this.selecionarGenero(estudante.genero);
    cy.get(this.seletores.celular).type(estudante.celular);
    this.selecionarDataNascimento(estudante.dataNascimento);
    estudante.materias.forEach((materia) => this.adicionarMateria(materia));
    estudante.hobbies.forEach((hobby) => this.marcarHobby(hobby));
    cy.get(this.seletores.upload).selectFile(estudante.arquivo);
    cy.get(this.seletores.endereco).type(estudante.endereco);
    this.selecionarEstadoECidade(estudante);
  }

  selecionarGenero(genero) {
    cy.get(`input[name="gender"][value="${genero}"]`).check();
  }

  // Datepicker: em vez de digitar no campo (o componente reformata o texto
  // enquanto digitamos), abrimos o calendário e escolhemos mês, ano e dia.
  selecionarDataNascimento(data) {
    cy.get(this.seletores.dataNascimento).click();
    cy.get(this.seletores.seletorDeMes).select(data.getMonth().toString());
    cy.get(this.seletores.seletorDeAno).select(data.getFullYear().toString());

    // As classes dos dias têm 3 dígitos: dia 7 -> "react-datepicker__day--007".
    // O :not(...) ignora dias "fantasmas" do mês anterior/seguinte que o calendário exibe.
    const dia = String(data.getDate()).padStart(3, '0');
    cy.get(`.react-datepicker__day--${dia}:not(.react-datepicker__day--outside-month)`).click();
  }

  // Autocomplete (react-select): digitamos e clicamos na opção com o texto EXATO,
  // para "Arts" nunca escolher outra opção que apenas contenha essas letras.
  adicionarMateria(materia) {
    cy.get(this.seletores.materiasInput).type(materia);
    cy.get(`${this.seletores.materiasContainer} ${this.seletores.opcaoDoSelect}`)
      .contains(new RegExp(`^${materia}$`))
      .click();
  }

  marcarHobby(hobby) {
    cy.contains(this.seletores.labelDosHobbies, hobby).click();
  }

  // Estado e cidade são escolhidos ao acaso NA TELA, assim o teste não depende
  // de uma lista fixa de cidades. O valor escolhido é guardado no próprio
  // objeto do estudante para ser validado no popup depois.
  selecionarEstadoECidade(estudante) {
    this.escolherOpcaoAleatoria(this.seletores.estado).then((estado) => {
      estudante.estado = estado;
    });
    this.escolherOpcaoAleatoria(this.seletores.cidade).then((cidade) => {
      estudante.cidade = cidade;
    });
  }

  escolherOpcaoAleatoria(seletorDoSelect) {
    cy.get(seletorDoSelect).click();

    return cy.get(`${seletorDoSelect} ${this.seletores.opcaoDoSelect}`).then(($opcoes) => {
      const opcao = Cypress._.sample($opcoes.toArray());
      const texto = opcao.innerText.trim();
      cy.wrap(opcao).click();
      return cy.wrap(texto);
    });
  }

  enviar() {
    cy.get(this.seletores.botaoEnviar).click();
  }

  validarPopupDeConfirmacao(estudante) {
    cy.get(this.seletores.popup).should('be.visible');
    cy.get(this.seletores.tituloDoPopup).should('have.text', 'Thanks for submitting the form');

    const data = estudante.dataNascimento;
    const dataFormatada = `${String(data.getDate()).padStart(2, '0')} ${MESES[data.getMonth()]},${data.getFullYear()}`;
    const nomeDoArquivo = estudante.arquivo.split('/').pop();

    this.validarLinhaDoPopup('Student Name', `${estudante.nome} ${estudante.sobrenome}`);
    this.validarLinhaDoPopup('Student Email', estudante.email);
    this.validarLinhaDoPopup('Gender', estudante.genero);
    this.validarLinhaDoPopup('Mobile', estudante.celular);
    this.validarLinhaDoPopup('Date of Birth', dataFormatada);
    this.validarLinhaDoPopup('Subjects', estudante.materias.join(', '));
    this.validarLinhaDoPopup('Hobbies', estudante.hobbies.join(', '));
    this.validarLinhaDoPopup('Picture', nomeDoArquivo);
    this.validarLinhaDoPopup('Address', estudante.endereco);

    // Estado e cidade só são conhecidos depois que o teste os escolheu na tela,
    // por isso a leitura fica dentro de um cy.then().
    cy.then(() => {
      this.validarLinhaDoPopup('State and City', `${estudante.estado} ${estudante.cidade}`);
    });
  }

  validarLinhaDoPopup(rotulo, valorEsperado) {
    cy.contains(this.seletores.celulaDaTabela, rotulo)
      .next()
      .should('have.text', valorEsperado);
  }

  // BUG conhecido do DemoQA: o botão "Close" lança o erro
  // "findDOMNode is not a function" e o popup não fecha (reproduzido também
  // manualmente, fora do Cypress). Ver docs/plano-de-testes.md (BUG-01).
  // Fechamos com a tecla ESC, que o popup aceita normalmente.
  fecharPopup() {
    cy.get(this.seletores.botaoFecharPopup).should('be.visible');
    cy.get('body').type('{esc}');
    cy.get(this.seletores.popup).should('not.exist');
  }
}

export default new PracticeFormPage();
