import { fusionarDatos } from '../services/fusionService';
import { getMultipleCharacters } from './swapiService';
import { APIGatewayProxyHandler } from 'aws-lambda';

export const handler: APIGatewayProxyHandler = async () => {
  try {
    // Si quieres loguear los personajes, hazlo dentro del handler
    const swapiData = await getMultipleCharacters(3);
    console.log('Personajes SWAPI:', swapiData);

    const fusionados = await fusionarDatos();
    return {
      statusCode: 200,
      body: JSON.stringify(fusionados),
    };
  } catch (error) {
    console.error('Error en fusionados.handler:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Error interno del servidor' }),
    };
  }
};
