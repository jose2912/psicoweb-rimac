"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.obtenerFusionados = void 0;
const fusionService_1 = require("../services/fusionService");
const obtenerFusionados = async (req, res) => {
    try {
        const datos = await (0, fusionService_1.fusionarDatos)();
        // Aquí deberías guardar en DB también
        res.json(datos);
    }
    catch (error) {
        res.status(500).json({ error: 'Error al fusionar datos' });
    }
};
exports.obtenerFusionados = obtenerFusionados;
