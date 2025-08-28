import express from 'express';
import { obtenerFusionados } from './controllers/fusionados';

const app = express();
app.use(express.json());

app.get('/fusionados', obtenerFusionados);

app.listen(3000, () => {
  console.log('Servidor escuchando en el puerto 3000');
});
