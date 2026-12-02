import { conexao } from '../database/conexao.js';

export async function criarFornecedor(nome, cnpj) {
    const [resultado] = await conexao.execute(
        'INSERT INTO fornecedor (nome, cnpj) VALUES (?, ?)',
        [nome, cnpj]
    );

    return resultado.insertId;
}

export async function listarFornecedores() {
    const [resultado] = await conexao.execute(
        'SELECT * FROM fornecedor ORDER BY id_fornecedor'
    );

    return resultado;
}

export async function buscarFornecedorPorId(id) {
    const [resultado] = await conexao.execute(
        'SELECT * FROM fornecedor WHERE id_fornecedor = ?',
        [id]
    );

    return resultado[0];
}

export async function atualizarFornecedor(id, dados) {
    const campos = [];
    const valores = [];

    if (dados.nome !== undefined) {
        campos.push('nome = ?');
        valores.push(dados.nome);
    }

    if (dados.cnpj !== undefined) {
        campos.push('cnpj = ?');
        valores.push(dados.cnpj);
    }

    valores.push(id);

    await conexao.execute(
        `UPDATE fornecedor SET ${campos.join(', ')} WHERE id_fornecedor = ?`,
        valores
    );
}

export async function excluirFornecedor(id) {
    await conexao.execute(
        'DELETE FROM fornecedor WHERE id_fornecedor = ?',
        [id]
    );
}
