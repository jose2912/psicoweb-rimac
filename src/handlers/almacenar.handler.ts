import { handler } from '../handlers/almacenar.handler';
import { APIGatewayProxyEvent } from 'aws-lambda';

describe('almacenar.handler', () => {
  it('debería retornar status 201 y mensaje de éxito', async () => {
    const mockEvent: APIGatewayProxyEvent = {
      body: JSON.stringify({
        usuario: 'Jose',
        comentario: 'Prueba técnica completada',
        timestamp: '2025-08-28T13:15:00Z', 
      }),
      headers: {},
      multiValueHeaders: {},
      httpMethod: 'POST',
      isBase64Encoded: false,
      path: '',
      pathParameters: null,
      queryStringParameters: null,
      multiValueQueryStringParameters: null,
      stageVariables: null,
      requestContext: {} as any,
      resource: '',
    };

    const response = await handler(mockEvent);
    expect(response.statusCode).toBe(201);
    expect(JSON.parse(response.body)).toEqual({
      mensaje: 'Guardado exitosamente',
    });
  });
});
