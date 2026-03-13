
require("dotenv").config();
const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

let cadastros = [];
let id = 1;

app.use(express.json());

function emailValido(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function telefoneValido(telefone) {
    const regex = /^\d{10,11}$/;
    return regex.test(telefone);
}

function validarCadastro(req, res, next) {
    const { nome, email, telefone, mensagem } = req.body;
    
    if (!nome || nome.length < 3) {
        return res.status(400).json({ erro: "Nome deve conter pelo menos 3 caracteres" });
    }

    if (!emailValido(email)) {
        return res.status(400).json({ erro: "Email inválido" });
    }

    if (!telefoneValido(telefone)) {
        return res.status(400).json({ erro: "Telefone inválido" });
    }

    if (mensagem && mensagem.length > 500) {
        return res.status(400).json({ erro: "A mensagem deve conter no máximo 500 caracteres" });
    }
    
    next();
}

app.get("/", (req, res) => {
  res.send("API rodando");
});

app.get("/cadastros", (req, res) => {
  res.json(cadastros);
});

app.post("/cadastros", validarCadastro, (req, res) => {
  const { nome, email, telefone, mensagem } = req.body;

  const novoCadastro = {
    id: id++,
    nome,
    email,
    telefone,
    mensagem: mensagem || null,
  };

  cadastros.push(novoCadastro);
  res.status(201).json({
    message: "Cadastro criado com sucesso",
    cadastro: novoCadastro,
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta http://localhost:${PORT}`);
});
