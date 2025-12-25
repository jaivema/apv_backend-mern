import Veterinario from "../models/Veterinario.js";

const registrar = async (req, res) => {
  try {
    const { email } = req.body;
    const usuarioDuplicado = await Veterinario.findOne({ email });
  
    if (usuarioDuplicado) {
      const error = new Error("Usuario ya registrado");
      return res.status(400).json({ msg: error.message });
    }
    const veterinario = new Veterinario(req.body);
    const veterinarioGuardado = await veterinario.save();
  
    res.json(veterinarioGuardado);
  } catch (error) { 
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
	} catch (error) {
		console.log(error);
	}
};

const confirmar = async (req, res) => {
	const { token } = req.params;
	try {
		const confirmarUsuario = await Veterinario.findOne({ token });

		if (!confirmarUsuario) {
			const error = new Error("Token no valido");
			return res.status(404).json({ msg: error.message });
		}

		confirmarUsuario.token = null;
    confirmarUsuario.confirmado = true;
    
		const validado = await confirmarUsuario.save();

    if (!validado) {
      const error = new Error("Hubo un error al confirmar tu cuenta");
      return res.status(404).json({ msg: error.message });
    }
    
		console.info(confirmarUsuario);
		res.json({
			msg: "Usuario confirmado correctamente",
			usuario: confirmarUsuario,
		});
	} catch (error) {
		console.log(error.message);
	}
};

export { registrar, perfil, perfiles, confirmar };
