import { HttpError } from '../lib/http-error.js';

export function validate(schema) {
  return (request, _response, next) => {
    const result = schema.safeParse(request.body);
    if (!result.success) {
      const details = result.error.issues.map((issue) => ({
        path: issue.path.join('.'),
        message: issue.message,
      }));
      return next(new HttpError(400, 'Request validation failed.', {
        code: 'VALIDATION_ERROR',
        details,
      }));
    }

    request.body = result.data;
    return next();
  };
}
