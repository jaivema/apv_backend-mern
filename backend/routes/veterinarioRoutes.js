import express from 'express';
import { registrar, perfil, perfiles, confirmar } from '../controllers/veterinarioController.js';

const router = express.Router();

router.post('/', registrar);
router.get('/perfil', perfil);
router.get('/perfiles', perfiles);
router.get('/confirmar/:token', confirmar);

export default router;