import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE
});

export default pool;



//é a chave de acesso. Ele diz ao seu sistema Node.js: "Guarde essas credenciais, abra o canal de comunicação com o PostgreSQL e prepare um grupo de conexões prontas para serem usadas quando os usuários começarem a acessar o site".
