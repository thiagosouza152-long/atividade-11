# Testes das 12 rotas

Use `http://localhost:3000` como endereço base.

## Fornecedores

### 1. Cadastrar fornecedor
`POST /fornecedor`

```json
{
  "nome": "Fornecedor Um",
  "cnpj": "12345678000195"
}
```

### 2. Listar fornecedores
`GET /fornecedor`

### 3. Buscar fornecedor
`GET /fornecedor/1`

### 4. Atualizar fornecedor
`PATCH /fornecedor/1`

```json
{
  "nome": "Fornecedor Atualizado"
}
```

### 5. Excluir fornecedor
`DELETE /fornecedor/1`

A exclusão do fornecedor não apaga os produtos. O vínculo deles passa a ser `NULL`.

## Produtos

### 6. Cadastrar produto
`POST /produto`

```json
{
  "descricao": "Teclado",
  "preco": 100,
  "peso": 0.5
}
```

O produto começa sem fornecedor. Não envie `fk_id_fornecedor` nesta rota.

### 7. Listar produtos
`GET /produto`

### 8. Buscar produto
`GET /produto/1`

A resposta mostra os dados do fornecedor quando houver vínculo. O `LEFT JOIN` também permite encontrar produtos sem fornecedor.

### 9. Atualizar produto
`PATCH /produto/1`

```json
{
  "preco": 120
}
```

Envie apenas os campos que deseja alterar: `descricao`, `preco` ou `peso`.

### 10. Excluir produto
`DELETE /produto/1`

## Vínculo entre produto e fornecedor

### 11. Vincular fornecedor ao produto
`PATCH /produto/1/fornecedor/1`

O produto e o fornecedor precisam existir. Essa rota também troca o fornecedor atual por outro.

### 12. Remover somente o vínculo
`PATCH /produto/1/remover-fornecedor`

O produto e o fornecedor não são excluídos.

## Códigos HTTP utilizados

- `200`: consulta, atualização ou exclusão realizada.
- `201`: cadastro realizado.
- `400`: dados ou IDs inválidos.
- `404`: produto ou fornecedor não encontrado.
- `500`: erro inesperado ou de acesso ao banco.

## Testes de validação

Também faça estes testes:

1. Tente cadastrar fornecedor com nome de 2 letras.
2. Tente cadastrar fornecedor com CNPJ com menos de 14 números.
3. Tente cadastrar produto com preço igual a zero.
4. Tente buscar um ID que não existe.
5. Tente vincular um fornecedor que não existe.
6. Cadastre pelo menos 3 fornecedores e 5 produtos e tire prints dos resultados para a pasta `docs/testes`.
