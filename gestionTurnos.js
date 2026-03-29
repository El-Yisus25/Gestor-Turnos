import dotenv from "dotenv";
dotenv.config();

import express from "express";
import path from "path";
import mongoose from "mongoose";
import cors from "cors";
import Turno from "./models/Turno.js";

const app = express();
app.use(cors());
app.use(express.json());

// Servir frontend estático
app.use(express.static(path.join(process.cwd(), "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(process.cwd(), "public", "index.html"));
});

// 🔗 Conexión a MongoDB usando Atlas (lee MONGODB_URI desde .env)
const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/turnos";

async function conectarBD() {
  try {
    await mongoose.connect(uri);
    console.log("MongoDB conectado");
  } catch (err) {
    console.error("Error conectando a MongoDB:", err);
    process.exit(1);
  }
}
conectarBD();

mongoose.connection.on("disconnected", () => {
  console.warn("MongoDB desconectado");
});

// 📌 Crear turno
app.post("/turnos", async (req, res) => {
  const turno = new Turno(req.body);
  await turno.save();
  res.json(turno);
});

// 📌 Obtener turnos
app.get("/turnos", async (req, res) => {
  const turnos = await Turno.find();
  res.json(turnos);
});

// 📌 Actualizar turno
app.put("/turnos/:id", async (req, res) => {
  const id = req.params.id;
  const datos = req.body;

  const turnoActualizado = await Turno.findByIdAndUpdate(id, datos, {
    new: true,
    runValidators: true,
  });

  if (!turnoActualizado) {
    return res.status(404).json({ mensaje: "Turno no encontrado" });
  }

  res.json(turnoActualizado);
});

// 📌 Eliminar turno
app.delete("/turnos/:id", async (req, res) => {
  await Turno.findByIdAndDelete(req.params.id);
  res.json({ mensaje: "Turno eliminado" });
});

app.listen(3000, () => console.log("Servidor en puerto 3000"));