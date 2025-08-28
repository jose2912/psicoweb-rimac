"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getClimaPorCiudad = void 0;
const axios_1 = __importDefault(require("axios"));
const API_KEY = process.env.WEATHER_API_KEY;
const getClimaPorCiudad = async (ciudad) => {
    const response = await axios_1.default.get(`http://api.weatherapi.com/v1/current.json`, {
        params: { key: API_KEY, q: ciudad },
    });
    return response.data;
};
exports.getClimaPorCiudad = getClimaPorCiudad;
