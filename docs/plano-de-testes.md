# Plano de testes

## Escopo
_O que será testado e o que fica de fora._

## Estratégia
_Tipos de teste (E2E, API, exploratório) e critérios de priorização._

## Cenários
| ID | Cenário | Prioridade | Automatizado |
|----|---------|------------|--------------|
| CT-01 | | | |

## Bugs encontrados
| ID | Título | Severidade | Passos para reproduzir | Esperado | Obtido |
|----|--------|------------|------------------------|----------|--------|
| BUG-01 | Botão "Close" do popup de confirmação do Practice Form não fecha o popup | Baixa (existe contorno: tecla ESC) | 1. Acessar https://demoqa.com/automation-practice-form<br>2. Preencher os campos obrigatórios (First Name, Last Name, Gender, Mobile)<br>3. Clicar em Submit<br>4. No popup "Thanks for submitting the form", clicar em Close | O popup fecha | O popup continua aberto e o console exibe `Uncaught TypeError: Lr.findDOMNode is not a function`. Reproduzido manualmente, fora do Cypress, em 07/12/2026. A tecla ESC fecha o popup normalmente; a automação usa esse caminho |
| BUG-02 | Excluir um registro no Web Tables apaga também todos os registros cadastrados na sessão | Alta (perda de dados sem aviso) | 1. Acessar https://demoqa.com/webtables<br>2. Cadastrar dois registros pelo botão Add (ex.: Ana e Bruno)<br>3. Clicar em Delete na linha da Ana | Apenas o registro da Ana é removido | Ana **e** Bruno são removidos. O mesmo acontece ao excluir o registro do meio, ao excluir com a busca ativa e até ao excluir um registro original (ex.: Alden): todos os registros novos somem junto. Reproduzido manualmente e com 4 cenários isolados no Cypress em 07/12/2026. A automação exclui cada registro só se ele ainda existir e, ao final, valida que nenhum dos 12 continua na tabela |
| BUG-03 | No Web Tables, registros com dados longos deixam os botões Edit/Delete embaixo da coluna de anúncios | Média (o usuário não consegue excluir nem editar o registro) | 1. Acessar https://demoqa.com/webtables numa tela de 1366×768<br>2. Cadastrar um registro com First Name "Maximiliano", Last Name "Vandervort-Schowalter" e Email "maximiliano.vandervortschowalter.x7k2pq@teste.com"<br>3. Tentar clicar em Delete na linha do registro | A tabela se ajusta ao espaço da página (ou ganha rolagem) e os botões continuam clicáveis | A tabela fica mais larga que a sua coluna e a coluna de anúncios da direita fica por cima da coluna Action: o clique em Delete cai no anúncio. Encontrado no CI (GitHub Actions) em 07/12/2026, com um nome longo gerado pelo faker, e reproduzido localmente com os dados acima. A automação esconde a coluna de anúncios, que não faz parte do escopo testado |
