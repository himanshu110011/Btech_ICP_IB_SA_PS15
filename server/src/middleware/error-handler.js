const STATUS_CODES = {
  400: 'VALIDATION_ERROR',
  401: 'UNAUTHENTICATED',
  403: 'FORBIDDEN',
  404: 'NOT_FOUND',
  429: 'TOO_MANY_REQUESTS',
};
const API_ERROR_CODES = new Set([
  'VALIDATION_ERROR',
  'UNAUTHENTICATED',
  'INVALID_CREDENTIALS',
  'FORBIDDEN',
  'NOT_FOUND',
  'TOO_MANY_REQUESTS',
  'SERVER_ERROR',
]);

export function notFoundHandler(_request, response) {
  response.status(404).json({
    success: false,
    error: { code: 'NOT_FOUND', message: 'Route not found.' },
  });
}

export function errorHandler(error, _request, response, _next) {
  const isInvalidJson = error.type === 'entity.parse.failed';
  const isTooLarge = error.type === 'entity.too.large';
  const status = isInvalidJson || isTooLarge ? 400 : error.statusCode || 500;
  if (status >= 500) console.error(error);
  const message = isInvalidJson
    ? 'Invalid JSON request body.'
    : isTooLarge
      ? 'Request body must be 10kb or less.'
      : status >= 500
        ? 'Internal server error.'
        : error.message;

  response.status(status).json({
    success: false,
    error: {
      code: API_ERROR_CODES.has(error.code)
        ? error.code
        : STATUS_CODES[status] || 'SERVER_ERROR',
      message: message || 'Internal server error.',
      ...(error.details ? { details: error.details } : {}),
    },
  });
}
