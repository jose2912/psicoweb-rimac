import axios from 'axios';

const API_KEY = process.env.WEATHER_API_KEY;

export const getClimaPorCiudad = async (ciudad: string) => {
  const response = await axios.get(`http://api.weatherapi.com/v1/current.json`, {
    params: { key: API_KEY, q: ciudad },
  });
  return response.data;
};
