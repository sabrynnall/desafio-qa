import { Given, When, Then, Before, After } from '@badeball/cypress-cucumber-preprocessor';
import { faker } from '@faker-js/faker';
import {
  criarUsuario,
  gerarToken,
  verificarAutorizacao,
  listarLivros,
  alugarLivros,
  buscarUsuario,
  excluirUsuario,
} from '../api/bookstore.api';

// Guarda os dados que um step produz e o próximo step precisa usar
// (userID, token, livros escolhidos...). É zerado antes de cada cenário
// para que um cenário nunca dependa de sobras de outro.
let contexto = {};

Before({ tags: '@api' }, () => {
  contexto = {};
});

// Limpeza: apaga o usuário criado para não deixar lixo na API.
After({ tags: '@api' }, () => {
  if (contexto.token && contexto.userId) {
    excluirUsuario(contexto.token, contexto.userId);
  }
});

Given('que crio um novo usuário', () => {
  // A API exige senha forte: maiúscula, minúscula, número e caractere especial.
  contexto.credenciais = {
    userName: `qa_${faker.internet.username()}_${Date.now()}`,
    password: `Qa@1${faker.string.alphanumeric(8)}`,
  };

  criarUsuario(contexto.credenciais).then((resposta) => {
    expect(resposta.status, 'status da criação do usuário').to.eq(201);
    expect(resposta.body.username).to.eq(contexto.credenciais.userName);
    expect(resposta.body.userID).to.be.a('string').and.not.be.empty;

    contexto.userId = resposta.body.userID;
  });
});

Given('gero um token de acesso para esse usuário', () => {
  gerarToken(contexto.credenciais).then((resposta) => {
    expect(resposta.status, 'status da geração do token').to.eq(200);
    expect(resposta.body.status).to.eq('Success');
    expect(resposta.body.token).to.be.a('string').and.not.be.empty;

    contexto.token = resposta.body.token;
  });
});

Given('confirmo que o usuário está autorizado', () => {
  verificarAutorizacao(contexto.credenciais).then((resposta) => {
    expect(resposta.status, 'status da autorização').to.eq(200);
    expect(resposta.body, 'usuário autorizado').to.eq(true);
  });
});

When('listo os livros disponíveis', () => {
  listarLivros().then((resposta) => {
    expect(resposta.status, 'status da listagem de livros').to.eq(200);
    expect(resposta.body.books, 'lista de livros').to.be.an('array').and.not.be.empty;

    contexto.livrosDisponiveis = resposta.body.books;
  });
});

When('alugo {int} livros da lista', (quantidade) => {
  // "Livre escolha": sorteamos livros diferentes a cada execução.
  const escolhidos = faker.helpers.arrayElements(contexto.livrosDisponiveis, quantidade);
  contexto.isbnsAlugados = escolhidos.map((livro) => livro.isbn);

  alugarLivros(contexto.token, contexto.userId, contexto.isbnsAlugados).then((resposta) => {
    expect(resposta.status, 'status do aluguel').to.eq(201);

    const isbnsRetornados = resposta.body.books.map((livro) => livro.isbn);
    expect(isbnsRetornados).to.have.members(contexto.isbnsAlugados);
  });
});

Then('os detalhes do usuário devem exibir os {int} livros alugados', (quantidade) => {
  buscarUsuario(contexto.token, contexto.userId).then((resposta) => {
    expect(resposta.status, 'status da consulta do usuário').to.eq(200);
    expect(resposta.body.userId).to.eq(contexto.userId);
    expect(resposta.body.username).to.eq(contexto.credenciais.userName);

    const isbnsDoUsuario = resposta.body.books.map((livro) => livro.isbn);
    expect(isbnsDoUsuario).to.have.length(quantidade);
    expect(isbnsDoUsuario).to.have.members(contexto.isbnsAlugados);

    cy.log(`Livros alugados: ${resposta.body.books.map((livro) => livro.title).join(', ')}`);
  });
});
