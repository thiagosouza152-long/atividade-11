import express from 'express';
import {
    cadastrarFornecedor,
    listarTodosFornecedores,
    buscarFornecedor,
    editarFornecedor,
    removerFornecedor
} from '../controller/fornecedorController.js';

const router = express.Router();

router.post('/', cadastrarFornecedor);
router.get('/', listarTodosFornecedores);
router.get('/:id', buscarFornecedor);
router.patch('/:id', editarFornecedor);
router.delete('/:id', removerFornecedor);

export default router;
