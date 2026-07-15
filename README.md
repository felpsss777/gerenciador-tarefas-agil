# TaskFlow - Sistema de Gerenciamento Ágil de Tarefas

Projeto acadêmico desenvolvido para simular o planejamento, desenvolvimento e controle de qualidade de um software usando GitHub, Kanban e integração contínua.

## Objetivo
Permitir que uma equipe cadastre, consulte, edite, exclua e acompanhe tarefas divididas entre **A Fazer**, **Em Progresso** e **Concluído**.

## Escopo inicial
- CRUD de tarefas;
- visualização em quadro Kanban;
- pesquisa de tarefas;
- armazenamento local no navegador;
- testes automatizados;
- pipeline com GitHub Actions.

## Metodologia ágil
Foi adotado um modelo híbrido com princípios do Scrum e execução visual por Kanban. O backlog foi dividido em pequenos cartões, priorizados e movimentados entre as colunas To Do, In Progress e Done.

## Mudança de escopo
Durante o desenvolvimento foi identificada a necessidade de classificar as tarefas por prioridade. A funcionalidade **prioridade Baixa, Média ou Alta** foi adicionada ao formulário, aos cartões e ao filtro do sistema. O Kanban deve receber o cartão “Adicionar prioridade às tarefas”, primeiro em To Do e depois em Done.

## Tecnologias
- Node.js 18 ou superior;
- HTML5, CSS3 e JavaScript;
- API `localStorage`;
- Node Test Runner;
- GitHub Actions.

## Como executar
```bash
git clone URL_DO_SEU_REPOSITORIO
cd taskflow
npm start
```
Acesse `http://localhost:3000`.

## Executar testes
```bash
npm test
```

## Estrutura
```text
.github/workflows/node-ci.yml
public/index.html
public/style.css
public/app.js
src/server.js
src/taskService.js
tests/taskService.test.js
docs/
```

## Qualidade
A cada `push` ou `pull request` para a branch `main`, o GitHub Actions executa os testes. Isso reduz a chance de código inválido ser integrado ao projeto.

## Principais beneficiados
Gestores acompanham o progresso e as prioridades; desenvolvedores organizam o trabalho; clientes ganham previsibilidade sobre entregas.

## Autor
Felipe Duarte Almeida - UniFECAF - Análise e Desenvolvimento de Sistemas.
