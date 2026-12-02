import 'dotenv/config';
import express from 'express';
import fornecedorRoutes from './routes/fornecedorRoutes.js';
import produtoRoutes from './routes/produtoRoutes.js';

const app = express();

// Permite receber dados em JSON.
app.use(express.json());

// Rotas da API.
app.use('/fornecedor', fornecedorRoutes);
app.use('/produto', produtoRoutes);

app.get('/', (req, res) => {
    res.status(200).json({ mensagem: 'API de Produtos e Fornecedores funcionando!' });
});

// Resposta para caminhos que não existem.
app.use((req, res) => {
    res.status(404).json({ mensagem: 'Rota não encontrada.' });
});

const porta = process.env.PORT || 3000;

app.listen(porta, () => {
    console.log(`Servidor rodando em http://localhost:${porta}`);
});
