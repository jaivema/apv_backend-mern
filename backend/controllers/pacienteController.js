import Paciente from "../models/Paciente.js";

const nuevoPaciente = async (req, res) => {
  try {
    const paciente = new Paciente(req.body);
    paciente.veterinario = req.veterinario._id;
    
    const pacienteGuardado = await paciente.save();
    
    res.json(pacienteGuardado);

  } catch (error) {
    console.log(error);
  }
};
const obtenerPacientes = async (req, res) => {
  console.log(req.veterinario._id);
  console.log("Obteniendo pacientes");
  try {
    const pacientes = await Paciente
      .find()
      .where("veterinario")
      .equals(req.veterinario._id);
    
    if (!pacientes) {
      const error = new Error("No tienes pacientes");
      return res.status(404).json({ msg: error.message });
    }

    res.json(pacientes);

  } catch (error) {
    console.log(error.message);
  }
};
const obtenerPaciente = async (req, res) => {
  console.log("Obteniendo un paciente del veterinario");
  
  const { id } = req.params;
  const paciente = await Paciente.findById(id);
  
  console.log(paciente.id)
  console.log(paciente.veterinario);
  console.log(req.veterinario._id);

  if (paciente.veterinario.toString() !== req.veterinario._id.toString()) {
    const error = new Error("Acción no válida");
    return res.status(404).json({ msg: error.message });
  }

  res.json(paciente);
};
const actualizarPaciente = async (req, res) => {
  console.log("Actualizando un paciente");
};
const eliminarPaciente = async (req, res) => {
  console.log("Eliminando un paciente");
};

export {
  nuevoPaciente,
  obtenerPacientes,
  obtenerPaciente,
  actualizarPaciente,
  eliminarPaciente
};