# Plano de testes

## Objetivo
Validar, com testes automatizados, os fluxos principais da API do Book Store e de cinco telas do [demoqa.com](https://demoqa.com), registrando os defeitos encontrados no caminho.

## Escopo

**Dentro do escopo**
| Área | O que é validado |
|---|---|
| API Book Store | Criação de usuário, geração de token, autorização, listagem de livros, aluguel de livros e consulta dos detalhes do usuário |
| Practice Form | Preenchimento de todos os campos, upload de arquivo, envio e conteúdo do popup de confirmação |
| Browser Windows | Abertura de nova janela e a mensagem exibida nela |
| Web Tables | Criar, editar e excluir registros, incluindo a criação e exclusão em massa (12 registros) |
| Progress Bar | Iniciar, parar antes de 25%, retomar até 100% e resetar |
| Sortable | Ordenação por arrastar e soltar nas abas List e Grid |

**Fora do escopo** (decisão consciente, pelo foco do desafio)
- Testes de performance, carga e segurança.
- Acessibilidade e layout responsivo (celular e tablet).
- Execução em vários navegadores: a suíte roda no Electron; o Chrome está disponível pelo `npm run test:chrome`.
- As demais telas do demoqa e os anúncios do site, que são conteúdo de terceiros.

## Estratégia
| Tema | Abordagem |
|---|---|
| Níveis de teste | **API**: requisições diretas com `cy.request`, por uma camada de serviço sem validações. **Frontend**: testes ponta a ponta (E2E) no navegador |
| Escrita dos cenários | **BDD** em Gherkin (português), escritos de forma declarativa: descrevem o comportamento, e não cliques |
| Organização do código | Page Objects por tela, steps de navegação compartilhados e fábricas de dados |
| Massa de dados | Gerada com **Faker** a cada execução, para evitar dependência de dados fixos e variar as entradas. Exceção: o bônus do Web Tables usa uma tabela fixa no `.feature`, porque os dados fazem parte da especificação |
| Isolamento | Cada cenário começa do zero: o usuário da API é criado e excluído no próprio cenário, e as telas são recarregadas a cada cenário |
| Determinismo | Nada depende de tempo de espera fixo: o Progress Bar usa um relógio controlado (`cy.clock`), e as validações usam as esperas automáticas do Cypress |
| Execução contínua | GitHub Actions a cada push e pull request, com relatório HTML do Cucumber como evidência |
| Defeitos | Cada falha é reproduzida manualmente, fora da automação, antes de ser registrada como bug. Contornos na automação são comentados e apontam para o bug |

**Critérios de aceite da suíte**
- Todos os cenários automatizados passam no CI.
- Uma falha só é aceita como "do site" quando é reproduzida manualmente e registrada na seção de bugs.
- Um teste novo precisa passar em 3 execuções seguidas, sem retry, antes de ser considerado estável.

## Cenários

**Automatizados**
| ID | Cenário | Prioridade | Feature | Automatizado |
|----|---------|------------|---------|--------------|
| CT-01 | Criar usuário, gerar token, confirmar autorização, alugar 2 livros e validar os detalhes do usuário | Alta | [bookstore.feature](../cypress/e2e/api/bookstore.feature) | ✅ |
| CT-02 | Preencher todos os campos do Practice Form com dados aleatórios, enviar com upload de `.txt` e validar o popup | Alta | [practiceForm.feature](../cypress/e2e/frontend/practiceForm.feature) | ✅ |
| CT-03 | Abrir uma nova janela e validar a mensagem "This is a sample page" | Média | [browserWindows.feature](../cypress/e2e/frontend/browserWindows.feature) | ✅ |
| CT-04 | Criar, editar e excluir um registro no Web Tables | Alta | [webTables.feature](../cypress/e2e/frontend/webTables.feature) | ✅ |
| CT-05 | Criar 12 registros a partir de uma tabela do Cucumber e excluir todos | Média | [webTables.feature](../cypress/e2e/frontend/webTables.feature) | ✅ |
| CT-06 | Parar a barra antes de 25%, validar, retomar até 100% e resetar | Média | [progressBar.feature](../cypress/e2e/frontend/progressBar.feature) | ✅ |
| CT-07 | Embaralhar e ordenar os itens da aba List por arrastar e soltar | Média | [sortable.feature](../cypress/e2e/frontend/sortable.feature) | ✅ |
| CT-08 | Embaralhar e ordenar os itens da aba Grid por arrastar e soltar | Baixa | [sortable.feature](../cypress/e2e/frontend/sortable.feature) | ✅ |
| CT-09 | Smoke: a página inicial carrega e exibe os cards das categorias | Alta | [home.feature](../cypress/e2e/smoke/home.feature) | ✅ |

**Mapeados e não automatizados** (próximos passos sugeridos)
| ID | Cenário | Prioridade | Automatizado |
|----|---------|------------|--------------|
| CT-10 | API: criar usuário com senha fora das regras deve retornar erro 400 e a mensagem da regra | Alta | ❌ |
| CT-11 | API: gerar token com credenciais inválidas não deve autorizar o usuário | Alta | ❌ |
| CT-12 | API: alugar um ISBN inexistente deve retornar erro e não alterar a coleção do usuário | Média | ❌ |
| CT-13 | API: acessar os detalhes do usuário sem token deve retornar 401 | Alta | ❌ |
| CT-14 | Practice Form: enviar sem os campos obrigatórios deve destacar os campos e não abrir o popup | Média | ❌ |
| CT-15 | Web Tables: cadastrar com e-mail em formato inválido não deve salvar o registro | Média | ❌ |
| CT-16 | Web Tables: a busca deve filtrar por qualquer coluna e mostrar "No rows found" quando não houver resultado | Baixa | ❌ |

## Ambiente
| Item | Valor |
|---|---|
| Aplicação | https://demoqa.com (frontend e API) |
| Ferramenta | Cypress 16.5 com Cucumber (`@badeball/cypress-cucumber-preprocessor`) |
| Navegador | Electron (padrão do `cypress run`); Chrome opcional |
| Resolução | 1366 × 768 |
| Node.js | 20 ou superior |
| Execução contínua | GitHub Actions (`ubuntu-latest`) |
| Evidências | Relatório HTML do Cucumber (`reports/cucumber-report.html`) e capturas de tela nas falhas |

## Bugs encontrados
| ID | Título | Severidade | Passos para reproduzir | Esperado | Obtido |
|----|--------|------------|------------------------|----------|--------|
| BUG-01 | Botão "Close" do popup de confirmação do Practice Form não fecha o popup | Baixa (existe contorno: tecla ESC) | 1. Acessar https://demoqa.com/automation-practice-form<br>2. Preencher os campos obrigatórios (First Name, Last Name, Gender, Mobile)<br>3. Clicar em Submit<br>4. No popup "Thanks for submitting the form", clicar em Close | O popup fecha | O popup continua aberto e o console exibe `Uncaught TypeError: Lr.findDOMNode is not a function`. Reproduzido manualmente, fora do Cypress, em 07/12/2026. A tecla ESC fecha o popup normalmente; a automação usa esse caminho |
| BUG-02 | Excluir um registro no Web Tables apaga também todos os registros cadastrados na sessão | Alta (perda de dados sem aviso) | 1. Acessar https://demoqa.com/webtables<br>2. Cadastrar dois registros pelo botão Add (ex.: Ana e Bruno)<br>3. Clicar em Delete na linha da Ana | Apenas o registro da Ana é removido | Ana **e** Bruno são removidos. O mesmo acontece ao excluir o registro do meio, ao excluir com a busca ativa e até ao excluir um registro original (ex.: Alden): todos os registros novos somem junto. Reproduzido manualmente e com 4 cenários isolados no Cypress em 07/12/2026. A automação exclui cada registro só se ele ainda existir e, ao final, valida que nenhum dos 12 continua na tabela |
| BUG-03 | No Web Tables, registros com dados longos deixam os botões Edit/Delete embaixo da coluna de anúncios | Média (o usuário não consegue excluir nem editar o registro) | 1. Acessar https://demoqa.com/webtables numa tela de 1366×768<br>2. Cadastrar um registro com First Name "Maximiliano", Last Name "Vandervort-Schowalter" e Email "maximiliano.vandervortschowalter.x7k2pq@teste.com"<br>3. Tentar clicar em Delete na linha do registro | A tabela se ajusta ao espaço da página (ou ganha rolagem) e os botões continuam clicáveis | A tabela fica mais larga que a sua coluna e a coluna de anúncios da direita fica por cima da coluna Action: o clique em Delete cai no anúncio. Encontrado no CI (GitHub Actions) em 07/12/2026, com um nome longo gerado pelo faker, e reproduzido localmente com os dados acima. A automação esconde a coluna de anúncios, que não faz parte do escopo testado |
