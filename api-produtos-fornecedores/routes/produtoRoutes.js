import express from 'express';
import {
    cadastrarProduto,
    listarTodosProdutos,
    buscarProduto,
    editarProduto,
    removerProduto,
    vincularFornecedor,
    removerVinculoFornecedor
} from '../controller/produtoController.js';

const router = express.Router();

router.post('/', cadastrarProduto);
router.get('/', listarTodosProdutos);
router.get('/:id', buscarProduto);
router.patch('/:id', editarProduto);
router.delete('/:id', removerProduto);
router.patch('/:idProduto/fornecedor/:idFornecedor', vincularFornecedor);
router.patch('/:idProduto/remover-fornecedor', removerVinculoFornecedor);

export default router;
