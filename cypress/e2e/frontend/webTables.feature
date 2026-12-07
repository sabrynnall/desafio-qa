# language: pt
@frontend @webTables
Funcionalidade: Gerenciamento de registros no Web Tables
  Como usuário do DemoQA
  Quero cadastrar, editar e excluir registros na tabela
  Para manter a lista de funcionários atualizada

  Contexto:
    Dado que acesso a página inicial do DemoQA
    Quando escolho a opção "Elements" na página inicial
    E clico no submenu "Web Tables"

  Cenário: Criar, editar e deletar um registro
    Quando cadastro um novo registro
    Então o registro deve aparecer na tabela
    Quando edito o salário e o departamento do registro
    Então a tabela deve exibir os dados atualizados
    Quando deleto o registro
    Então o registro não deve mais aparecer na tabela

  Cenário: Criar 12 registros dinamicamente e deletar todos
    Quando cadastro os seguintes registros:
      | nome     | sobrenome | email                      | idade | salario | departamento |
      | Ana      | Souza     | ana.souza@teste.com        | 25    | 3500    | QA           |
      | Bruno    | Lima      | bruno.lima@teste.com       | 31    | 5200    | Dev          |
      | Carla    | Mendes    | carla.mendes@teste.com     | 28    | 4100    | RH           |
      | Diego    | Rocha     | diego.rocha@teste.com      | 40    | 8900    | Financeiro   |
      | Elisa    | Costa     | elisa.costa@teste.com      | 22    | 2800    | Marketing    |
      | Fabio    | Alves     | fabio.alves@teste.com      | 35    | 6700    | Vendas       |
      | Gabriela | Nunes     | gabriela.nunes@teste.com   | 29    | 4600    | Produto      |
      | Hugo     | Martins   | hugo.martins@teste.com     | 45    | 9800    | Juridico     |
      | Isabela  | Ferreira  | isabela.ferreira@teste.com | 33    | 5900    | Suporte      |
      | Joao     | Pereira   | joao.pereira@teste.com     | 27    | 3900    | Dados        |
      | Karina   | Ribeiro   | karina.ribeiro@teste.com   | 38    | 7300    | Design       |
      | Lucas    | Teixeira  | lucas.teixeira@teste.com   | 24    | 3100    | Infra        |
    Então todos os registros cadastrados devem aparecer na tabela
    Quando deleto todos os registros cadastrados
    Então nenhum dos registros cadastrados deve aparecer na tabela
