import FornecedorService from '../services/fornecedor.service.js';

async function createFornecedorController(req, res) {
    try {
        const fornecedor = await FornecedorService.createFornecedorService(req.body);
        res.status(201).send(fornecedor);
    } catch (error) {
        res.status(400).send(error.message);
    }
}

async function findAllFornecedorController(req, res) {
    try {
        const fornecedores = await FornecedorService.findAllFornecedorService();
        res.status(200).send(fornecedores);
    } catch (error) {
        res.status(404).send(error.message);
    }
}

async function findFornecedorByIdController(req, res) {
    try {
        const fornecedor = await FornecedorService.findFornecedorByIdService(req.params.id);
        res.status(200).send(fornecedor);
    } catch (error) {
        res.status(404).send(error.message);
    }
}

async function updateFornecedorController(req, res) {
    try {
        const fornecedor = await FornecedorService.updateFornecedorService(req.body, req.params.id);
        res.status(200).send(fornecedor);
    } catch (error) {
        res.status(400).send(error.message);
    }
}

async function deleteFornecedorController(req, res) {
    try {
        const result = await FornecedorService.deleteFornecedorService(req.params.id);
        res.status(200).send(result);
    } catch (error) {
        res.status(400).send(error.message);
    }
}

export default {
    createFornecedorController,
    findAllFornecedorController,
    findFornecedorByIdController,
    updateFornecedorController,
    deleteFornecedorController
};
