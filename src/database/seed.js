import { db } from "./db.js";

await db.exec(`
  DROP TABLE IF EXISTS usuarios;

  CREATE TABLE usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT,
    email TEXT,
    tipo TEXT
  );

  INSERT INTO usuarios (nome, email, tipo) VALUES
  ('Ana Silva', 'ana@email.com', 'ADMIN'),
  ('Bruno Lima', 'bruno@email.com', 'USER'),
  ('Carlos Souza', 'carlos@email.com', 'USER'),
  ('Daniela Rocha', 'daniela@email.com', 'ADMIN'),
  ('Eduardo Alves', 'edu@email.com', 'USER'),
  ('Fernanda Costa', 'fer@email.com', 'USER'),
  ('Gabriel Santos', 'gabriel@email.com', 'USER'),
  ('Helena Martins', 'helena@email.com', 'ADMIN'),
  ('Igor Pereira', 'igor@email.com', 'USER'),
  ('Juliana Melo', 'juliana@email.com', 'USER');
`);

console.log("Banco de usuários populado com sucesso!");
process.exit();