"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const fusionService_1 = require("../services/fusionService");
const swapiService_1 = require("./swapiService");
const handler = async () => {
    try {
        // Si quieres loguear los personajes, hazlo dentro del handler
        const swapiData = await (0, swapiService_1.getMultipleCharacters)(3);
        console.log('Personajes SWAPI:', swapiData);
        const fusionados = await (0, fusionService_1.fusionarDatos)();
        return {
            statusCode: 200,
            body: JSON.stringify(fusionados),
        };
    }
    catch (error) {
        console.error('Error en fusionados.handler:', error);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: 'Error interno del servidor' }),
        };
    }
};
exports.handler = handler;
