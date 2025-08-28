import axios from 'axios';

const SWAPI_BASE_URL = 'https://swapi.dev/api';

/**
 * Consulta un personaje por ID desde SWAPI.
 * @param id Número del personaje (ej. 1 = Luke Skywalker)
 */
export async function getCharacterById(id: number) {
  try {
    const response = await axios.get(`${SWAPI_BASE_URL}/people/${id}`);
    return {
      name: response.data.name,
      height: response.data.height,
      gender: response.data.gender,
      birth_year: response.data.birth_year,
      homeworld: response.data.homeworld,
    };
  } catch (error) {
    console.error(`Error al consultar SWAPI: ${error}`);
    throw new Error('No se pudo obtener el personaje de SWAPI');
  }
}

/**
 * Consulta múltiples personajes (por defecto los primeros 5).
 */
export async function getMultipleCharacters(limit = 5) {
  const characters = [];
  for (let i = 1; i <= limit; i++) {
    const character = await getCharacterById(i);
    characters.push(character);
  }
  return characters;
}
export {}; // 👈 Esto convierte el archivo en un módulo explícito
