import FornecedorRepository from '../repositories/fornecedor.repository.js';

async function createFornecedorService(novoFornecedor) {
    return await FornecedorRepository.createFornecedorRepository(novoFornecedor);
}

async function findAllFornecedorService() {
    return await FornecedorRepository.findAllFornecedorRepository();
}

async function findFornecedorByIdService(id) {
    return await FornecedorRepository.findFornecedorByIdRepository(id);
}

async function updateFornecedorService(novoFornecedor, id) {
    return await FornecedorRepository.updateFornecedorRepository(id, novoFornecedor);
}

async function deleteFornecedorService(id) {
    return await FornecedorRepository.deleteFornecedorRepository(id);
}

export default {
    createFornecedorService,
    findAllFornecedorService,
    findFornecedorByIdService,
    updateFornecedorService,
    deleteFornecedorService
};
