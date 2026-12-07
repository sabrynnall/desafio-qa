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
