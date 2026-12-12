const mongoose = require("mongoose");

const personagemSchema = new mongoose.Schema(
  {
    nome: { type: String, required: true },
    planeta: String,
    afiliacao: String,
    especie: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Personagem", personagemSchema);