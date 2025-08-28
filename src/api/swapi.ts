import axios from 'axios';

export const getPersonajes = async () => {
  const response = await axios.get('https://swapi.dev/api/people/');
  return response.data.results;
};
