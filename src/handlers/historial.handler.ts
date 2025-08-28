export const handler = async () => {
  // Aquí deberías consultar DynamoDB si lo configuras
  return {
    statusCode: 200,
    body: JSON.stringify({ historial: [] }),
  };
};
