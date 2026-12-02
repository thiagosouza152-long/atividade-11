import { Fornecedor } from '../model/Fornecedor.js';
import {
    criarFornecedor,
    listarFornecedores,
    buscarFornecedorPorId,
    atualizarFornecedor,
    excluirFornecedor
} from '../repository/fornecedorRepository.js';

export async function cadastrarFornecedor(req, res) {
    try {
        const dados = req.body || {};

        if (Object.keys(dados).some(campo => campo !== 'nome' && campo !== 'cnpj')) {
            return res.status(400).json({ mensagem: 'Envie somente nome e cnpj.' });
        }

        const fornecedor = new Fornecedor(dados.nome, dados.cnpj);
        const erro = fornecedor.validar();

        if (erro) {
            return res.status(400).json({ mensagem: erro });
        }

        const id = await criarFornecedor(fornecedor.nome.trim(), fornecedor.cnpj);

        return res.status(201).json({
            mensagem: 'Fornecedor cadastrado com sucesso.',
            id_fornecedor: id
        });
    } catch (erro) {
        console.error(erro);

        if (erro.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ mensagem: 'Este CNPJ já está cadastrado.' });
        }

        return res.status(500).json({ mensagem: 'Erro ao cadastrar fornecedor.' });
    }
}

export async function listarTodosFornecedores(req, res) {
    try {
        const fornecedores = await listarFornecedores();
        return res.status(200).json(fornecedores);
    } catch (erro) {
        console.error(erro);
        return res.status(500).json({ mensagem: 'Erro ao listar fornecedores.' });
    }
}

export async function buscarFornecedor(req, res) {
    try {
        const id = req.params.id;

        if (!Fornecedor.validarId(id)) {
            return res.status(400).json({ mensagem: 'ID inválido.' });
        }

        const fornecedor = await buscarFornecedorPorId(id);

        if (!fornecedor) {
            return res.status(404).json({ mensagem: 'Fornecedor não encontrado.' });
        }

        return res.status(200).json(fornecedor);
    } catch (erro) {
        console.error(erro);
        return res.status(500).json({ mensagem: 'Erro ao buscar fornecedor.' });
    }
}

export async function editarFornecedor(req, res) {
    try {
        const id = req.params.id;
        const dados = req.body || {};

        if (!Fornecedor.validarId(id)) {
            return res.status(400).json({ mensagem: 'ID inválido.' });
        }

        if (Object.keys(dados).length === 0) {
            return res.status(400).json({ mensagem: 'Envie pelo menos um campo para atualizar.' });
        }

        if (Object.keys(dados).some(campo => campo !== 'nome' && campo !== 'cnpj')) {
            return res.status(400).json({ mensagem: 'Envie somente nome e cnpj.' });
        }

        const fornecedor = new Fornecedor(dados.nome, dados.cnpj);
        const erro = fornecedor.validarAtualizacao();

        if (erro) {
            return res.status(400).json({ mensagem: erro });
        }

        const fornecedorExiste = await buscarFornecedorPorId(id);

        if (!fornecedorExiste) {
            return res.status(404).json({ mensagem: 'Fornecedor não encontrado.' });
        }

        await atualizarFornecedor(id, dados);

        return res.status(200).json({ mensagem: 'Fornecedor atualizado com sucesso.' });
    } catch (erro) {
        console.error(erro);

        if (erro.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ mensagem: 'Este CNPJ já está cadastrado.' });
        }

        return res.status(500).json({ mensagem: 'Erro ao atualizar fornecedor.' });
    }
}

export async function removerFornecedor(req, res) {
    try {
        const id = req.params.id;

        if (!Fornecedor.validarId(id)) {
            return res.status(400).json({ mensagem: 'ID inválido.' });
        }

        const fornecedor = await buscarFornecedorPorId(id);

        if (!fornecedor) {
            return res.status(404).json({ mensagem: 'Fornecedor não encontrado.' });
        }

        await excluirFornecedor(id);

        return res.status(200).json({ mensagem: 'Fornecedor excluído com sucesso.' });
    } catch (erro) {
        console.error(erro);
        return res.status(500).json({ mensagem: 'Erro ao excluir fornecedor.' });
    }
}
