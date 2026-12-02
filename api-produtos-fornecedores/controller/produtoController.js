import { Produto } from '../model/Produto.js';
import { Fornecedor } from '../model/Fornecedor.js';
import {
    criarProduto,
    listarProdutos,
    buscarProdutoPorId,
    atualizarProduto,
    excluirProduto,
    vincularFornecedor as salvarVinculo,
    removerFornecedor as apagarVinculo
} from '../repository/produtoRepository.js';
import { buscarFornecedorPorId } from '../repository/fornecedorRepository.js';

export async function cadastrarProduto(req, res) {
    try {
        const dados = req.body || {};

        if (Object.keys(dados).some(campo =>
            campo !== 'descricao' && campo !== 'preco' && campo !== 'peso')) {
            return res.status(400).json({
                mensagem: 'Envie somente descricao, preco e peso. O fornecedor é vinculado em outra rota.'
            });
        }

        const produto = new Produto(dados.descricao, dados.preco, dados.peso);
        const erro = produto.validar();

        if (erro) {
            return res.status(400).json({ mensagem: erro });
        }

        const id = await criarProduto(
            produto.descricao.trim(),
            Number(produto.preco),
            Number(produto.peso)
        );

        return res.status(201).json({
            mensagem: 'Produto cadastrado com sucesso.',
            id_produto: id
        });
    } catch (erro) {
        console.error(erro);
        return res.status(500).json({ mensagem: 'Erro ao cadastrar produto.' });
    }
}

export async function listarTodosProdutos(req, res) {
    try {
        const produtos = await listarProdutos();
        return res.status(200).json(produtos);
    } catch (erro) {
        console.error(erro);
        return res.status(500).json({ mensagem: 'Erro ao listar produtos.' });
    }
}

export async function buscarProduto(req, res) {
    try {
        const id = req.params.id;

        if (!Produto.validarId(id)) {
            return res.status(400).json({ mensagem: 'ID inválido.' });
        }

        const produto = await buscarProdutoPorId(id);

        if (!produto) {
            return res.status(404).json({ mensagem: 'Produto não encontrado.' });
        }

        return res.status(200).json(produto);
    } catch (erro) {
        console.error(erro);
        return res.status(500).json({ mensagem: 'Erro ao buscar produto.' });
    }
}

export async function editarProduto(req, res) {
    try {
        const id = req.params.id;
        const dados = req.body || {};

        if (!Produto.validarId(id)) {
            return res.status(400).json({ mensagem: 'ID inválido.' });
        }

        if (Object.keys(dados).length === 0) {
            return res.status(400).json({ mensagem: 'Envie pelo menos um campo para atualizar.' });
        }

        if (Object.keys(dados).some(campo =>
            campo !== 'descricao' && campo !== 'preco' && campo !== 'peso')) {
            return res.status(400).json({
                mensagem: 'Envie somente descricao, preco e peso. O fornecedor é alterado em outra rota.'
            });
        }

        const produto = new Produto(dados.descricao, dados.preco, dados.peso);
        const erro = produto.validarAtualizacao();

        if (erro) {
            return res.status(400).json({ mensagem: erro });
        }

        const produtoExiste = await buscarProdutoPorId(id);

        if (!produtoExiste) {
            return res.status(404).json({ mensagem: 'Produto não encontrado.' });
        }

        await atualizarProduto(id, dados);

        return res.status(200).json({ mensagem: 'Produto atualizado com sucesso.' });
    } catch (erro) {
        console.error(erro);
        return res.status(500).json({ mensagem: 'Erro ao atualizar produto.' });
    }
}

export async function removerProduto(req, res) {
    try {
        const id = req.params.id;

        if (!Produto.validarId(id)) {
            return res.status(400).json({ mensagem: 'ID inválido.' });
        }

        const produto = await buscarProdutoPorId(id);

        if (!produto) {
            return res.status(404).json({ mensagem: 'Produto não encontrado.' });
        }

        await excluirProduto(id);

        return res.status(200).json({ mensagem: 'Produto excluído com sucesso.' });
    } catch (erro) {
        console.error(erro);
        return res.status(500).json({ mensagem: 'Erro ao excluir produto.' });
    }
}

export async function vincularFornecedor(req, res) {
    try {
        const idProduto = req.params.idProduto;
        const idFornecedor = req.params.idFornecedor;

        if (!Produto.validarId(idProduto) || !Fornecedor.validarId(idFornecedor)) {
            return res.status(400).json({ mensagem: 'ID do produto ou do fornecedor inválido.' });
        }

        const produto = await buscarProdutoPorId(idProduto);

        if (!produto) {
            return res.status(404).json({ mensagem: 'Produto não encontrado.' });
        }

        const fornecedor = await buscarFornecedorPorId(idFornecedor);

        if (!fornecedor) {
            return res.status(404).json({ mensagem: 'Fornecedor não encontrado.' });
        }

        await salvarVinculo(idProduto, idFornecedor);

        return res.status(200).json({ mensagem: 'Fornecedor vinculado ao produto com sucesso.' });
    } catch (erro) {
        console.error(erro);
        return res.status(500).json({ mensagem: 'Erro ao vincular fornecedor.' });
    }
}

export async function removerVinculoFornecedor(req, res) {
    try {
        const idProduto = req.params.idProduto;

        if (!Produto.validarId(idProduto)) {
            return res.status(400).json({ mensagem: 'ID do produto inválido.' });
        }

        const produto = await buscarProdutoPorId(idProduto);

        if (!produto) {
            return res.status(404).json({ mensagem: 'Produto não encontrado.' });
        }

        await apagarVinculo(idProduto);

        return res.status(200).json({ mensagem: 'Vínculo removido. Os registros foram mantidos.' });
    } catch (erro) {
        console.error(erro);
        return res.status(500).json({ mensagem: 'Erro ao remover vínculo.' });
    }
}
