import { Request, Response } from 'express';
import { fusionarDatos } from '../services/fusionService';

export const obtenerFusionados = async (req: Request, res: Response) => {
  try {
    const datos = await fusionarDatos();
    // Aquí deberías guardar en DB también
    res.json(datos);
  } catch (error) {
    res.status(500).json({ error: 'Error al fusionar datos' });
  }
};
