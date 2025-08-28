"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.setCache = exports.getCache = void 0;
const aws_sdk_1 = __importDefault(require("aws-sdk"));
const dynamo = new aws_sdk_1.default.DynamoDB.DocumentClient();
const TABLE_NAME = process.env.CACHE_TABLE || 'FusionCache';
const getCache = async () => {
    const result = await dynamo.get({
        TableName: TABLE_NAME,
        Key: { id: 'fusionados' },
    }).promise();
    const now = Date.now();
    if (result.Item && now - result.Item.timestamp < 1800000) {
        return result.Item.data;
    }
    return null;
};
exports.getCache = getCache;
const setCache = async (data) => {
    await dynamo.put({
        TableName: TABLE_NAME,
        Item: {
            id: 'fusionados',
            timestamp: Date.now(),
            data,
        },
    }).promise();
};
exports.setCache = setCache;
