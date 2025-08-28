"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCharacterById = getCharacterById;
exports.getMultipleCharacters = getMultipleCharacters;
const axios_1 = __importDefault(require("axios"));
const SWAPI_BASE_URL = 'https://swapi.dev/api';
/**
 * Consulta un personaje por ID desde SWAPI.
 * @param id Número del personaje (ej. 1 = Luke Skywalker)
 */
async function getCharacterById(id) {
    try {
        const response = await axios_1.default.get(`${SWAPI_BASE_URL}/people/${id}`);
        return {
            name: response.data.name,
            height: response.data.height,
            gender: response.data.gender,
            birth_year: response.data.birth_year,
            homeworld: response.data.homeworld,
        };
    }
    catch (error) {
        console.error(`Error al consultar SWAPI: ${error}`);
        throw new Error('No se pudo obtener el personaje de SWAPI');
    }
}
/**
 * Consulta múltiples personajes (por defecto los primeros 5).
 */
async function getMultipleCharacters(limit = 5) {
    const characters = [];
    for (let i = 1; i <= limit; i++) {
        const character = await getCharacterById(i);
        characters.push(character);
    }
    return characters;
}
exports.default = {};
