import cors from 'cors';

const DOMINIOS_ACEPTADOS = [
  'http://localhost:5173',
  'http://127.0.0.1:5173'
]

const corsMiddleware = ({ acceptedOrigins = DOMINIOS_ACEPTADOS } = {} || []) => cors({
  origin: (origin, callback) => {
    if (acceptedOrigins.indexOf(origin) !== -1 || !origin) {
      callback(null, true)
    } else {
      callback(new Error('No permitido por CORS'))
    }
  }
});
export default corsMiddleware;
