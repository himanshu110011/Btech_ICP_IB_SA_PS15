export function notFoundHandler(_request, response) {
  response.status(404).json({
    success: false,
    error: { message: 'Route not found.' },
  });
}

export function errorHandler(error, _request, response, _next) {
  const isInvalidJson = error.type === 'entity.parse.failed';
  const status = isInvalidJson ? 400 : error.statusCode || 500;
  if (status >= 500) console.error(error);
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
