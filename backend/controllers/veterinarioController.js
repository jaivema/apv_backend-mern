import Veterinario from "../models/Veterinario.js";

const registrar = async (req, res) => {
  const { email } = req.body;
  const usuarioDuplicado = await Veterinario.findOne({ email });

  if (usuarioDuplicado) {
    const error = new Error("Usuario ya registrado");
    return res.status(400).json({ msg: error.message });
  }

  try {
    const veterinario = new Veterinario(req.body);
    const veterinarioGuardado = await veterinario.save();

    res.json(veterinarioGuardado);
    
  }catch(error) {
    console.log(error);
  } 
};

const perfil = (req, res) => {
	res.json({ msg: "Mostrando perfil" });
};

const perfiles = async (req, res) => {
  try {
    const veterinarios = await Veterinario.find();
    
    res.json(veterinarios);

  }catch(error) {
    console.log(error);
  }
};

const confirmar = (req, res) => {
  console.log(req.params.token);
  res.json({ msg: "Confirmando cuenta" });
};

export { registrar, perfil, perfiles, confirmar };
