# language: pt
@frontend
Funcionalidade: Abertura de nova janela
  Como usuário do DemoQA
  Quero abrir uma nova janela a partir da página Browser Windows
  Para visualizar o conteúdo de exemplo

  Cenário: Abrir uma nova janela e validar a mensagem exibida
    Dado que acesso a página inicial do DemoQA
    Quando escolho a opção "Alerts, Frame & Windows" na página inicial
    E clico no submenu "Browser Windows"
    E clico no botão New Window
    Então uma nova janela deve ser aberta com a mensagem "This is a sample page"
    E fecho a nova janela
