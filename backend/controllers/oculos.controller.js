import pool from "../database/database.js";


export async function listarOculos(req, res) {
    try {
        const resultado = await pool.query("SELECT * FROM oculos");

        res.json(resultado.rows);

    } catch (erro) {
        console.error("Erro ao listar óculos:", erro.message);

        res.status(500).json({
            mensagem: "Erro ao buscar óculos."
        });
    }
}


export async function buscarOculosPorId(req, res) {
    try {
        const id = Number(req.params.id);

        const resultado = await pool.query(
            "SELECT * FROM oculos WHERE id = $1",
            [id]
        );

        if (resultado.rows.length === 0) {
            return res.status(404).json({
                mensagem: "Óculos não encontrado!"
            });
        }

        res.json(resultado.rows[0]);

    } catch (erro) {
        console.error("Erro ao buscar óculos:", erro.message);

        res.status(500).json({
            mensagem: "Erro ao buscar óculos."
        });
    }
}


export async function atualizarOculos(req, res) {
    try {
        const id = Number(req.params.id);
        const { nome, preco, marca } = req.body;

        const resultado = await pool.query(
            `UPDATE oculos
             SET nome = $1, preco = $2, marca = $3
             WHERE id = $4
             RETURNING *`,
            [nome, preco, marca, id]
        );

        if (resultado.rows.length === 0) {
            return res.status(404).json({
                mensagem: "Óculos não encontrado!"
            });
        }

        res.json({
            mensagem: "Óculos atualizado com sucesso!",
            oculos: resultado.rows[0]
        });

    } catch (erro) {
        console.error("Erro ao atualizar óculos:", erro.message);

        res.status(500).json({
            mensagem: "Erro ao atualizar óculos."
        });
    }
}




export async function excluirOculos(req, res) {
    try {
        const id = Number(req.params.id);

        const resultado = await pool.query(
            "DELETE FROM oculos WHERE id = $1 RETURNING *",
            [id]
        );

        if (resultado.rows.length === 0) {
            return res.status(404).json({
                mensagem: "Óculos não encontrado!"
            });
        }

        res.json({
            mensagem: "Óculos excluído com sucesso!"
        });

    } catch (erro) {
        console.error("Erro ao excluir óculos:", erro.message);

        res.status(500).json({
            mensagem: "Erro ao excluir óculos."
        });
    }
}

export async function cadastrarOculos(req, res) {
    try {
        const { nome, preco, marca } = req.body;

        const resultado = await pool.query(
            `INSERT INTO oculos (nome, preco, marca)
             VALUES ($1, $2, $3)
             RETURNING *`,
            [nome, preco, marca]
        );

        res.status(201).json({
            mensagem: "Óculos cadastrado com sucesso!",
            oculos: resultado.rows[0]
        });

    } catch (erro) {
        console.error("Erro ao cadastrar óculos:", erro.message);

        res.status(500).json({
            mensagem: "Erro ao cadastrar óculos."
        });
    }
}