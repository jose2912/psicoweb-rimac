"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const fusionService_1 = require("../services/fusionService");
const router = (0, express_1.Router)();
router.get('/', async (_req, res) => {
    try {
        const datos = await (0, fusionService_1.fusionarDatos)();
        res.json(datos);
    }
    catch (error) {
        console.error('❌ Error en /fusionados:', error.message);
        res.status(500).json({ error: 'Error al obtener datos fusionados' });
    }
});
exports.default = router;
