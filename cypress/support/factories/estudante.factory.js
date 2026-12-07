// Fábrica de dados: gera um estudante aleatório para o Practice Form.
// Centraliza a massa de dados num lugar só. O Page Object só preenche,
// sem saber de onde os dados vieram.

import { faker } from '@faker-js/faker';

// Valores aceitos pelo formulário do DemoQA (o site só aceita estas opções).
const GENEROS = ['Male', 'Female', 'Other'];
const HOBBIES = ['Sports', 'Reading', 'Music'];
const MATERIAS = ['Maths', 'English', 'Physics', 'Chemistry', 'Computer Science', 'History'];

export const gerarEstudante = () => {
  const nome = faker.person.firstName();
  const sobrenome = faker.person.lastName();

  return {
    nome,
    sobrenome,
    email: faker.internet.email({ firstName: nome, lastName: sobrenome, provider: 'teste.com' }).toLowerCase(),
    genero: faker.helpers.arrayElement(GENEROS),
    // O campo exige exatamente 10 dígitos.
    celular: faker.string.numeric({ length: 10, allowLeadingZeros: false }),
    dataNascimento: faker.date.birthdate({ mode: 'age', min: 18, max: 60 }),
    materias: faker.helpers.arrayElements(MATERIAS, { min: 1, max: 3 }),
    hobbies: faker.helpers.arrayElements(HOBBIES, { min: 1, max: 3 }),
    endereco: faker.location.streetAddress(),
    arquivo: 'cypress/fixtures/arquivo-upload.txt',
  };
};
