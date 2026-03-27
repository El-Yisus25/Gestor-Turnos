import mongoose from "mongoose";

const turnoSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  fecha: { type: Date, required: true },
  descripcion: { type: String },
  creadoAt: { type: Date, default: Date.now }
});

const Turno = mongoose.model("Turno", turnoSchema);
export default Turno;