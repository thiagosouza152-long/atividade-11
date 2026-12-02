import { conexao } from '../database/conexao.js';

export async function criarProduto(descricao, preco, peso) {
    const [resultado] = await conexao.execute(
        'INSERT INTO produto (descricao, preco, peso) VALUES (?, ?, ?)',
        [descricao, preco, peso]
    );

    return resultado.insertId;
}

export async function listarProdutos() {
    const [resultado] = await conexao.execute(
        `SELECT produto.*, fornecedor.nome AS fornecedor_nome,
         fornecedor.cnpj AS fornecedor_cnpj
         FROM produto
         LEFT JOIN fornecedor
         ON produto.fk_id_fornecedor = fornecedor.id_fornecedor
         ORDER BY produto.id_produto`
    );

    return resultado;
}

export async function buscarProdutoPorId(id) {
    const [resultado] = await conexao.execute(
        `SELECT produto.*, fornecedor.nome AS fornecedor_nome,
         fornecedor.cnpj AS fornecedor_cnpj
         FROM produto
         LEFT JOIN fornecedor
         ON produto.fk_id_fornecedor = fornecedor.id_fornecedor
         WHERE produto.id_produto = ?`,
        [id]
    );

    return resultado[0];
}

export async function atualizarProduto(id, dados) {
    const campos = [];
    const valores = [];

    if (dados.descricao !== undefined) {
        campos.push('descricao = ?');
        valores.push(dados.descricao);
    }

    if (dados.preco !== undefined) {
        campos.push('preco = ?');
        valores.push(Number(dados.preco));
    }

    if (dados.peso !== undefined) {
        campos.push('peso = ?');
        valores.push(Number(dados.peso));
    }

    valores.push(id);

    await conexao.execute(
        `UPDATE produto SET ${campos.join(', ')} WHERE id_produto = ?`,
        valores
    );
}

export async function excluirProduto(id) {
    await conexao.execute(
        'DELETE FROM produto WHERE id_produto = ?',
        [id]
    );
}

export async function vincularFornecedor(idProduto, idFornecedor) {
    await conexao.execute(
        'UPDATE produto SET fk_id_fornecedor = ? WHERE id_produto = ?',
        [idFornecedor, idProduto]
    );
}

export async function removerFornecedor(idProduto) {
    await conexao.execute(
        'UPDATE produto SET fk_id_fornecedor = NULL WHERE id_produto = ?',
        [idProduto]
    );
}
