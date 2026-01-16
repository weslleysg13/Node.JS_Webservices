import express from "express";
import usuarioRoutes from "./routes/usuarioRoutes.js";

const app = express();

app.use(express.json());
app.get("/", (req, res) => {
  res.json({
    message: "API de Usuários rodando com sucesso"
  });
});
app.use("/api/usuarios", usuarioRoutes);

export default app;