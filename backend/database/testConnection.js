import pool from "./database.js";

async function testarConexao() {
    try {
        const resultado = await pool.query("SELECT NOW()");
  
//select now() comando sql que solicita a data e hora atuais do banco.

        console.log("Conexão realizada com sucesso!");
        console.log(resultado.rows); //exibe a data e hora atuais do banco de dados.

    } catch (erro) {
        console.error("Erro ao conectar:", erro.message);

    } finally {
        await pool.end(); //encerra a conexão com o banco de dados.
    }
}

testarConexao();