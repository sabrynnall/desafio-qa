// Camada de serviço da Book Store API.
// Cada função representa UM endpoint e só sabe fazer a requisição.
// As validações (asserts) ficam nos steps, assim esta camada pode ser
// reutilizada em qualquer teste.

const API_URL = 'https://demoqa.com';

// failOnStatusCode: false -> o Cypress não falha sozinho em status 4xx/5xx.
// Quem decide se o status está certo é o teste, com uma mensagem clara.
const requisicao = (opcoes) => cy.request({ failOnStatusCode: false, ...opcoes });

const cabecalhoAutorizacao = (token) => ({ Authorization: `Bearer ${token}` });

export const criarUsuario = (credenciais) =>
  requisicao({
    method: 'POST',
    url: `${API_URL}/Account/v1/User`,
    body: credenciais,
  });

export const gerarToken = (credenciais) =>
  requisicao({
    method: 'POST',
    url: `${API_URL}/Account/v1/GenerateToken`,
    body: credenciais,
  });

export const verificarAutorizacao = (credenciais) =>
  requisicao({
    method: 'POST',
    url: `${API_URL}/Account/v1/Authorized`,
    body: credenciais,
  });

export const listarLivros = () =>
  requisicao({
    method: 'GET',
    url: `${API_URL}/BookStore/v1/Books`,
  });

export const alugarLivros = (token, userId, isbns) =>
  requisicao({
    method: 'POST',
    url: `${API_URL}/BookStore/v1/Books`,
    headers: cabecalhoAutorizacao(token),
    body: {
      userId,
      collectionOfIsbns: isbns.map((isbn) => ({ isbn })),
    },
  });

export const buscarUsuario = (token, userId) =>
  requisicao({
    method: 'GET',
    url: `${API_URL}/Account/v1/User/${userId}`,
    headers: cabecalhoAutorizacao(token),
  });

export const excluirUsuario = (token, userId) =>
  requisicao({
    method: 'DELETE',
    url: `${API_URL}/Account/v1/User/${userId}`,
    headers: cabecalhoAutorizacao(token),
  });
