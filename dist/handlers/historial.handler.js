"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const handler = async () => {
    // Aquí deberías consultar DynamoDB si lo configuras
    return {
        statusCode: 200,
        body: JSON.stringify({ historial: [] }),
    };
};
exports.handler = handler;
