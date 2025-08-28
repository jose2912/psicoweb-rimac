"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const handler = async (event) => {
    const body = JSON.parse(event.body);
    // Aquí puedes guardar en DynamoDB si lo configuras
    console.log('Datos personalizados:', body);
    return {
        statusCode: 201,
        body: JSON.stringify({ mensaje: 'Guardado exitosamente' }),
    };
};
exports.handler = handler;
