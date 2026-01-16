Desafio de Backend: Disciplinas de Node.JS + Webservices

1. Atividade

Vocês Deverão desenvolver uma aplicação que tenha uma API Rest que devolva pelo menos 3 resultados de consulta, por exemplo, produtos por categoria, detalhes de produtos, consulta por preço, profissionais de uma categoria, jogos da semana, próximos jogos de um time, últimos resultados, dentre outros...

2. Requisitos Técnicos

Ambiente: Node.js.

Framework: Express.js (recomendado) ou módulos nativos.

Padrão: RESTful API com respostas obrigatoriamente em formato JSON.

3. Estrutura de Dados

A base deve utilizar SQL, e pode ser de uma das seguintes linguagens: Mysql, PostgreSQL ou sqlite.

4. Critérios de Avaliação

Conectividade: O servidor deve subir sem erros e conectar-se a base.

Deverá haver um arquivo de documentação dizendo quais consultas podem ser usadas para teste.

Tratamento de Erros: Caso um produto não seja encontrado (ID inexistente), a API deve retornar o status 404 (Not Found) com uma mensagem adequada.

Qualidade do Código: Organização de pastas, classes, nomes de variáveis legíveis.

Dados Iniciais: O aluno deve fornecer um script seed.js ou os comandos SQL necessários para popular o banco com pelo menos 10 itens de teste.

-----------------------------------------------------------------------

A aplicação foi desenvolvida em Node.js utilizando Express.js, seguindo o padrão RESTful.
Todas as respostas da API são retornadas obrigatoriamente em formato JSON.
O banco de dados utilizado foi SQLite, com script seed para popular dados iniciais.
A API permite consultas de usuários por ID, e-mail e tipo, além de listar os usuários.

Para listar todos os usuários: http://localhost:3000/api/usuarios

Buscar usuário por ID: http://localhost:3000/api/usuarios/:id ; Exemplo: http://localhost:3000/api/usuarios/1 ; para erro: http://localhost:3000/api/usuarios/11

Buscar usuário por e-mail: http://localhost:3000/api/usuarios/email?email=EMAIL_DO_USUARIO ; Exemplo: http://localhost:3000/api/usuarios/email?email=ana@email.com

Buscar por tipo(ADMIN ou USER): http://localhost:3000/api/usuarios/tipo/:tipo ; Exemplo: http://localhost:3000/api/usuarios/tipo/ADMIN

Também roda no http://localhost:3000;