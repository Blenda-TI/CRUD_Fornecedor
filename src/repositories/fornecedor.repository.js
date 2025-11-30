import db from '../config/database.js';

db.run(`
    CREATE TABLE IF NOT EXISTS fornecedor (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        cnpj TEXT UNIQUE NOT NULL,
        nome TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL
    )
`);

function createFornecedorRepository(novoFornecedor) {
    return new Promise((resolve, reject) => {
        const { cnpj, nome, email } = novoFornecedor;

        db.run(
            `INSERT INTO fornecedor (cnpj, nome, email) VALUES (?, ?, ?)`,
            [cnpj, nome, email],
            function (error) {
                if (error) {
                    reject(error);
                } else {
                    resolve({ id: this.lastID, ...novoFornecedor });
                }
            }
        );
    });
}

function findAllFornecedorRepository() {
    return new Promise((resolve, reject) => {
        db.all(`SELECT * FROM fornecedor`, [], (error, rows) => {
            error ? reject(error) : resolve(rows);
        });
    });
}

function findFornecedorByIdRepository(id) {
    return new Promise((resolve, reject) => {
        db.get(
            `SELECT * FROM fornecedor WHERE id = ?`,
            [id],
            (error, row) => {
                error ? reject(error) : resolve(row);
            }
        );
    });
}

function updateFornecedorRepository(id, fornecedor) {
    return new Promise((resolve, reject) => {
        const {cnpj, nome, email } = fornecedor;

        db.run(
            `UPDATE fornecedor SET cnpj = ?, nome = ?, email = ? WHERE id = ?`,
            [cnpj, nome, email, id],
            function (error) {
                if (error) reject(error);
                else resolve({ id, ...fornecedor });
            }
        );
    });
}

function deleteFornecedorRepository(id) {
    return new Promise((resolve, reject) => {
        db.run(
            `DELETE FROM fornecedor WHERE id = ?`,
            [id],
            function (error) {
                if (error) reject(error);
                else resolve({ message: "Fornecedor deletado com sucesso" });
            }
        );
    });
}

export default {
    createFornecedorRepository,
    findAllFornecedorRepository,
    findFornecedorByIdRepository,
    updateFornecedorRepository,
    deleteFornecedorRepository
};
