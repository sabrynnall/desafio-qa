# language: pt
@frontend @progressBar
Funcionalidade: Controle da barra de progresso
  Como usuário do DemoQA
  Quero iniciar, parar e resetar a barra de progresso
  Para acompanhar o andamento de uma tarefa

  Contexto:
    Dado que acesso a página inicial do DemoQA
    Quando escolho a opção "Widgets" na página inicial
    E clico no submenu "Progress Bar"

  Cenário: Parar antes de 25%, completar e resetar a barra
    Quando inicio a barra de progresso
    E paro a barra em 20%
    Então o valor da barra deve ser menor ou igual a 25%
    E a barra deve continuar parada
    Quando retomo a barra até ela completar
    Então a barra deve chegar a 100%
    Quando reseto a barra
    Então a barra deve voltar para 0%
