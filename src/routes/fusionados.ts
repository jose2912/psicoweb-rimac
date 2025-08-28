import { Router } from 'express';
import { fusionarDatos } from '../services/fusionService';

const router = Router();

router.get('/', async (_req, res) => {
  try {
    const datos = await fusionarDatos();
    res.json(datos);
  } catch (error: any) {
    console.error('❌ Error en /fusionados:', error.message);
    res.status(500).json({ error: 'Error al obtener datos fusionados' });
  }
});

export default router;
