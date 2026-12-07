// Fábrica de dados: gera um funcionário aleatório para a tela Web Tables.

import { faker } from '@faker-js/faker';

// O campo de e-mail do site só aceita letras, números, "_", "-" e "."
// antes do @. Nomes como "O'Connor" quebrariam a validação, então
// removemos qualquer outro caractere.
const somenteCaracteresValidos = (texto) => texto.toLowerCase().replace(/[^a-z0-9]/g, '');

export const gerarFuncionario = () => {
  const nome = faker.person.firstName();
  const sobrenome = faker.person.lastName();
  const identificador = faker.string.alphanumeric(6).toLowerCase();

  return {
    nome,
    sobrenome,
    // O identificador aleatório garante e-mail único: é por ele que
    // encontramos a linha do registro na tabela.
    email: `${somenteCaracteresValidos(nome)}.${somenteCaracteresValidos(sobrenome)}.${identificador}@teste.com`,
    idade: String(faker.number.int({ min: 18, max: 65 })),
    salario: String(faker.number.int({ min: 1500, max: 20000 })),
    departamento: faker.commerce.department(),
  };
};
