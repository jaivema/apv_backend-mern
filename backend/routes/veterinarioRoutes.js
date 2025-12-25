import express from 'express';
import { registrar, perfil, perfiles, confirmar } from '../controllers/veterinarioController.js';

const router = express.Router();

router.get('/', perfiles);
router.post('/registrar', registrar);
router.get('/perfil', perfil);
router.get('/confirmar/:token', confirmar);

export default router;