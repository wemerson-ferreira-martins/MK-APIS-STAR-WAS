const express = require("express");
const mongoose = require("mongoose");
const Personagem = require("./models/Personagem");

const app = express();
app.use(express.json());

mongoose
  .connect("mongodb://127.0.0.1:27017/starwars")
  .then(() => console.log("MongoDB conectado"))
  .catch((erro) => console.error("Erro no MongoDB:", erro.message));

app.get("/", (req, res) => {
  res.json({ mensagem: "API Star Wars funcionando!" });
});

app.get("/personagens", async (req, res) => {
  const lista = await Personagem.find();
  res.json(lista);
});

app.get("/personagens/:id", async (req, res) => {
  try {
    const personagem = await Personagem.findById(req.params.id);
    if (!personagem) return res.status(404).json({ erro: "Não encontrado" });
    res.json(personagem);
  } catch (erro) {
    res.status(400).json({ erro: "ID inválido" });
  }
});

app.post("/personagens", async (req, res) => {
  try {
    const novo = await Personagem.create(req.body);
    res.status(201).json(novo);
  } catch (erro) {
    res.status(400).json({ erro: erro.message });
  }
});

app.put("/personagens/:id", async (req, res) => {
  try {
    const atualizado = await Personagem.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!atualizado) return res.status(404).json({ erro: "Não encontrado" });
    res.json(atualizado);
  } catch (erro) {
    res.status(400).json({ erro: erro.message });
  }
});

app.delete("/personagens/:id", async (req, res) => {
  try {
    const apagado = await Personagem.findByIdAndDelete(req.params.id);
    if (!apagado) return res.status(404).json({ erro: "Não encontrado" });
    res.json({ mensagem: "Personagem removido" });
  } catch (erro) {
    res.status(400).json({ erro: "ID inválido" });
  }
});

app.listen(3000, () => console.log("Rodando em http://localhost:3000"));