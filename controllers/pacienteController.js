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
  console.log("Obteniendo pacientes");
  console.log(req.veterinario._id);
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
  const { id } = req.params;
  const paciente = await Paciente.findById(id);

  if(!paciente) {
    const error = new Error("Paciente no encontrado");
    return res.status(404).json({ msg: error.message });
  }
  
  if (paciente.veterinario.toString() !== req.veterinario._id.toString()) {
    const error = new Error("Acción no válida");
    return res.status(404).json({ msg: error.message });
  }
  
  res.json(paciente);
};
const actualizarPaciente = async (req, res) => {
  const { id } = req.params;
  const paciente = await Paciente.findById(id);

  if(!paciente) {
    const error = new Error("Paciente no encontrado");
    return res.status(404).json({ msg: error.message });
  }
  
  if (paciente.veterinario.toString() !== req.veterinario._id.toString()) {
    const error = new Error("Acción no válida");
    return res.status(404).json({ msg: error.message });
  }
  
  paciente.nombre = req.body.nombre || paciente.nombre;
  paciente.propietario = req.body.propietario || paciente.propietario;
  paciente.email = req.body.email || paciente.email;
  paciente.fecha = req.body.fecha || paciente.fecha;
  paciente.sintomas = req.body.sintomas || paciente.sintomas;
  
  try {
    const pacienteActualizado = await paciente.save();
    res.json(pacienteActualizado);
  } catch (error) {
    console.log(error);
  }
};
const eliminarPaciente = async (req, res) => {
  console.log("Eliminando un paciente");
  const { id } = req.params;
  const paciente = await Paciente.findById(id);
  console.log(paciente);

  if(!paciente) {
    const error = new Error("Paciente no encontrado");
    return res.status(404).json({ msg: error.message });
  }
  
  if (paciente.veterinario.toString() !== req.veterinario._id.toString()) {
    const error = new Error("Acción no válida");
    return res.status(404).json({ msg: error.message });
  }
  
  try {
    await paciente.deleteOne();
    res.json({ msg: "Paciente eliminado" });
  } catch (error) {
    console.log(error);
  }

};

export {
  nuevoPaciente,
  obtenerPacientes,
  obtenerPaciente,
  actualizarPaciente,
  eliminarPaciente
};