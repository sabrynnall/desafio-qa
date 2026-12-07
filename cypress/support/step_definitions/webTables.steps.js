import { When, Then, Before } from '@badeball/cypress-cucumber-preprocessor';
import { faker } from '@faker-js/faker';
import webTablesPage from '../pages/webTables.page';
import { gerarFuncionario } from '../factories/funcionario.factory';

// contexto.funcionario -> o registro do cenário de criar/editar/deletar
// contexto.registros   -> os 12 registros do bônus
let contexto = {};

Before({ tags: '@webTables' }, () => {
  contexto = {};
});

// ---------- Criar, editar e deletar um registro ----------

When('cadastro um novo registro', () => {
  contexto.funcionario = gerarFuncionario();
  webTablesPage.cadastrar(contexto.funcionario);
});

Then('o registro deve aparecer na tabela', () => {
  webTablesPage.validarRegistroNaTabela(contexto.funcionario);
});

When('edito o salário e o departamento do registro', () => {
  const novosDados = {
    salario: String(faker.number.int({ min: 20001, max: 50000 })),
    departamento: faker.commerce.department(),
  };

  webTablesPage.editar(contexto.funcionario.email, novosDados);

  // Atualiza o que esperamos ver: os dados antigos + os novos por cima.
  contexto.funcionario = { ...contexto.funcionario, ...novosDados };
});

Then('a tabela deve exibir os dados atualizados', () => {
  webTablesPage.validarRegistroNaTabela(contexto.funcionario);
});

When('deleto o registro', () => {
  webTablesPage.deletar(contexto.funcionario.email);
});

Then('o registro não deve mais aparecer na tabela', () => {
  webTablesPage.validarRegistroAusente(contexto.funcionario.email);
});

// ---------- Bônus: vários registros a partir de uma tabela do Cucumber ----------

When('cadastro os seguintes registros:', (tabela) => {
  // hashes() transforma cada linha da tabela num objeto, usando o cabeçalho
  // como nome dos campos: { nome: 'Ana', sobrenome: 'Souza', ... }
  contexto.registros = tabela.hashes();
  contexto.registros.forEach((registro) => webTablesPage.cadastrar(registro));
});

Then('todos os registros cadastrados devem aparecer na tabela', () => {
  contexto.registros.forEach((registro) => webTablesPage.validarRegistroNaTabela(registro));
});

When('deleto todos os registros cadastrados', () => {
  // deletarSeExistir em vez de deletar: ver o BUG-02 no Page Object.
  contexto.registros.forEach((registro) => webTablesPage.deletarSeExistir(registro.email));
});

Then('nenhum dos registros cadastrados deve aparecer na tabela', () => {
  contexto.registros.forEach((registro) => webTablesPage.validarRegistroAusente(registro.email));
});
