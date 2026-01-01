import cors from 'cors';

const DOMINIOS_ACEPTADOS = [
  process.env.FRONTEND_URL
];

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
