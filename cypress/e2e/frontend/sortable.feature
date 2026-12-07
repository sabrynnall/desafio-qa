# language: pt
@frontend @sortable
Funcionalidade: Ordenação de itens com arrastar e soltar
  Como usuário do DemoQA
  Quero arrastar os itens para reorganizá-los
  Para deixá-los na ordem que eu preciso

  Contexto:
    Dado que acesso a página inicial do DemoQA
    Quando escolho a opção "Interactions" na página inicial
    E clico no submenu "Sortable"

  # A lista já começa em ordem crescente: embaralhamos primeiro para que
  # a ordenação final dependa de fato do arrastar e soltar.
  Esquema do Cenário: Ordenar os itens da aba <aba> em ordem crescente
    Quando abro a aba "<aba>"
    E embaralho os itens arrastando-os
    Então os itens devem aparecer na ordem embaralhada
    Quando arrasto os itens até ficarem em ordem crescente
    Então os itens devem estar em ordem crescente

    Exemplos:
      | aba  |
      | List |
      | Grid |
