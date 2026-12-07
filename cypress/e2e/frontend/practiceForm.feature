# language: pt
@frontend @practiceForm
Funcionalidade: Cadastro de estudante no Practice Form
  Como usuário do DemoQA
  Quero preencher o formulário de registro de estudante
  Para enviar meus dados e receber a confirmação

  Cenário: Preencher e enviar o formulário com dados aleatórios
    Dado que acesso a página inicial do DemoQA
    Quando escolho a opção "Forms" na página inicial
    E clico no submenu "Practice Form"
    E preencho todo o formulário com dados aleatórios
    E envio o formulário
    Então um popup de confirmação deve ser exibido com os dados enviados
    E fecho o popup
