"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const fusionados_1 = require("./controllers/fusionados");
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.get('/fusionados', fusionados_1.obtenerFusionados);
app.listen(3000, () => {
    console.log('Servidor escuchando en el puerto 3000');
});
