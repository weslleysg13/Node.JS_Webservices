import { db } from "../database/db.js";

class UsuarioController {

  async listar(req, res) {
    const usuarios = await db.all("SELECT * FROM usuarios");
    res.json(usuarios);
  }

  async buscarPorId(req, res) {
    const { id } = req.params;

    const usuario = await db.get(
      "SELECT * FROM usuarios WHERE id = ?",
      [id]
    );

    if (!usuario) {
      return res.status(404).json({
        error: "Usuário não encontrado"
      });
    }

    res.json(usuario);
  }

  async buscarPorEmail(req, res) {
    const { email } = req.query;

    const usuario = await db.get(
      "SELECT * FROM usuarios WHERE email = ?",
      [email]
    );

    if (!usuario) {
      return res.status(404).json({
        error: "Usuário não encontrado"
      });
    }

    res.json(usuario);
  }

  async buscarPorTipo(req, res) {
    const { tipo } = req.params;

    const usuarios = await db.all(
      "SELECT * FROM usuarios WHERE tipo = ?",
      [tipo]
    );

    res.json(usuarios);
  }
}

export default new UsuarioController();