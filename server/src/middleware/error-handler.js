export function notFoundHandler(_request, response) {
  response.status(404).json({
    success: false,
    error: { message: 'Route not found.' },
  });
}

export function errorHandler(error, _request, response, _next) {
  console.error(error);
  const isInvalidJson = error.type === 'entity.parse.failed';
  const status = isInvalidJson ? 400 : error.statusCode || 500;
  const message = isInvalidJson
    ? 'Invalid JSON request body.'
    : status < 500
      ? error.message
      : 'Internal server error.';

  response.status(status).json({
    success: false,
    error: { message },
  });
}
