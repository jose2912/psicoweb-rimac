// fusionService.test.ts

jest.mock('../../api/swapi', () => ({
  getPersonajes: jest.fn().mockResolvedValue([
    {
      name: 'Luke Skywalker',
      height: '172',
      gender: 'male',
      birth_year: '19BBY',
      homeworld: 'Tatooine',
    },
  ]),
}));

jest.mock('../../api/weather', () => ({
  getClimaPorCiudad: jest.fn().mockResolvedValue({
    current: {
      condition: { text: 'Sunny' },
      temp_c: 30,
      humidity: 40,
    },
  }),
}));

import { fusionarDatos } from '../../services/fusionService';

describe('fusionarDatos', () => {
  it('debería retornar un array de objetos fusionados con propiedades esperadas', async () => {
    const resultado = await fusionarDatos();

    expect(Array.isArray(resultado)).toBe(true);
    expect(resultado.length).toBeGreaterThan(0);

    const item = resultado[0];
    expect(item).toHaveProperty('nombre', 'Luke Skywalker');
    expect(item).toHaveProperty('planeta', 'Tatooine');
    expect(item).toHaveProperty('clima', 'Sunny');
    expect(item).toHaveProperty('temperaturaC', 30);
    expect(item).toHaveProperty('humedad', 40);
  });
});
