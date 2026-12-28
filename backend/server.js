
import express from "express";
import cors from "cors";

import oculosRoutes from "./routes/oculos.routes.js";

const app = express();

const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

// Rotas
app.use("/oculos", oculosRoutes);

// Inicialização do servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
