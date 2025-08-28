"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fusionarDatos = void 0;
const swapi_1 = require("../api/swapi");
const weather_1 = require("../api/weather");
const fusionarDatos = async () => {
    const personajes = await (0, swapi_1.getPersonajes)();
    const fusionados = [];
    for (const personaje of personajes) {
        const planeta = personaje.homeworld?.split('/').pop() || 'Tatooine';
        const clima = await (0, weather_1.getClimaPorCiudad)(planeta);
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
exports.fusionarDatos = fusionarDatos;
