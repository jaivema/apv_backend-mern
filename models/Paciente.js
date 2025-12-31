import mongoose from "mongoose";

const PacienteSchema = mongoose.Schema({
  nombre: {
    type: String,
    required: true,
    trim: true,
  },
  propietario: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    trim: true,
  },
  fecha: {
    type: Date,
    default: Date.now(),
  },
  sintomas: {
    type: String,
    required: true,
    trim: true,
  },
  veterinario: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Veterinario",
  },
},
{
  timestamps: true,
});

export default mongoose.model("Paciente", PacienteSchema);