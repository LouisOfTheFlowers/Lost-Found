import mongoose from "mongoose";
import dotenv from "dotenv";
import ObjectItem from "./models/ObjectItem.js";

dotenv.config();

const sampleItems = [
  {
    title: "Mochila preta",
    description: "Mochila preta com portátil e cadernos, vista na biblioteca.",
    location: "Biblioteca",
    type: "Perdido",
    date: new Date().toISOString().slice(0, 10),
  },
  {
    title: "Chaves com porta-chaves IPVC",
    description: "Chaves encontradas perto do bar da ESTG.",
    location: "Bar da ESTG",
    type: "Encontrado",
    date: new Date().toISOString().slice(0, 10),
  },
];

async function run() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await ObjectItem.deleteMany({});
    await ObjectItem.insertMany(sampleItems);
    console.log("Seed concluído com sucesso.");
  } catch (err) {
    console.error("Erro ao semear:", err);
  } finally {
    await mongoose.disconnect();
  }
}

run();
