# API de Produtos e Fornecedores

Projeto simples feito com Node.js, Express e MySQL2.

## 1. Abrir no VS Code

Abra a pasta `api-produtos-fornecedores` no VS Code.

## 2. Criar o banco de dados

1. Abra o MySQL Workbench.
2. Abra o arquivo `database/script.sql` (ou `banco.sql`).
3. Execute o script para criar o banco e as tabelas.

## 3. Configurar a conexão

1. Faça uma cópia do arquivo `.env.example`.
2. Renomeie a cópia para `.env`.
3. Preencha `DB_USER` e `DB_PASSWORD` com o usuário e a senha do seu MySQL.
4. Deixe o nome do banco como `api_produtos_fornecedores`, igual ao script SQL.

O arquivo `.env` não deve ser enviado ao GitHub.

## 4. Instalar as bibliotecas

No terminal do VS Code, dentro da pasta do projeto, execute:

```bash
npm install
```

## 5. Iniciar a API

```bash
npm start
```

A API ficará disponível em `http://localhost:3000`.

Para verificar se iniciou, abra `http://localhost:3000` no navegador. Deve aparecer uma mensagem dizendo que a API está funcionando.

## 6. Testar

Use Postman, Insomnia ou Thunder Client. Os caminhos e exemplos estão em `docs/testes/rotas.md`.

## Pastas do projeto

- `model`: classes e validações.
- `repository`: comandos SQL para acessar o MySQL.
- `controller`: recebe a requisição e devolve a resposta.
- `routes`: define os caminhos da API.
- `database`: script SQL e conexão com o banco.
