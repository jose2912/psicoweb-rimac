import AWS from 'aws-sdk';
import { Fusionado } from '../models/fusionado.model';

const dynamo = new AWS.DynamoDB.DocumentClient();
const TABLE_NAME = process.env.CACHE_TABLE || 'FusionCache';

export const getCache = async (): Promise<Fusionado[] | null> => {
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

export const setCache = async (data: Fusionado[]) => {
  await dynamo.put({
    TableName: TABLE_NAME,
    Item: {
      id: 'fusionados',
      timestamp: Date.now(),
      data,
    },
  }).promise();
};
