export function notFound(req, res) {
  res.status(404).json({ success: false, message: 'Resource not found' });
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);
  const status = error.status || 500;
  const message = status >= 500 ? 'An unexpected error occurred' : error.message;
  res.status(status).json({ success: false, message });
}
