import express from 'express';

const app = express();

app.use('/', (req, res) => {
  res.send('Hola desde el backend de APV con express');
})

app.listen(4000, () => {
  console.log('Servidor corriendo en el puerto 4000');
});