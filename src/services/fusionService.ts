import { getPersonajes } from '../api/swapi';
import { getClimaPorCiudad } from '../api/weather';
import { Fusionado } from '../models/fusionado.model';

export const fusionarDatos = async (): Promise<Fusionado[]> => {
  const personajes = await getPersonajes();
  const fusionados: Fusionado[] = [];

  for (const personaje of personajes) {
    const planeta = personaje.homeworld?.split('/').pop() || 'Tatooine';
    const clima = await getClimaPorCiudad(planeta);

    fusionados.push({
      nombre: personaje.name,
      planeta,
      clima: clima.current.condition.text,
      temperaturaC: clima.current.temp_c,
      humedad: clima.current.humidity,
    });
  }

  return fusionados;
};
