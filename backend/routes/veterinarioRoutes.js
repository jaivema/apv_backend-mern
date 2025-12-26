import express from 'express';
import {
  registrar,
  perfil,
  perfiles,
  confirmar,
  autenticar
} from '../controllers/veterinarioController.js';
import checkAuth from '../middleware/authMiddleware.js';


const router = express.Router();

router.post('/registrar', registrar);
router.get('/confirmar/:token', confirmar);
router.post('/login', autenticar);

router.get('/', perfiles);
router.get('/perfil', checkAuth, perfil);

export default router;
