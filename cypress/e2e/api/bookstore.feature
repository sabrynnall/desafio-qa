# language: pt
@api
Funcionalidade: Aluguel de livros na Book Store API
  Como um novo usuário da Book Store
  Quero criar minha conta e alugar livros
  Para consultar os livros que reservei

  Cenário: Criar usuário, autorizar e alugar dois livros
    Dado que crio um novo usuário
    E gero um token de acesso para esse usuário
    E confirmo que o usuário está autorizado
    Quando listo os livros disponíveis
    E alugo 2 livros da lista
    Então os detalhes do usuário devem exibir os 2 livros alugados
