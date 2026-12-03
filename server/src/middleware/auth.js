import { HttpError } from '../lib/http-error.js';
import { User } from '../models/user.model.js';
import { env } from '../config/env.js';
import { verifyAccessToken } from '../utils/auth-token.js';

export async function protect(request, _response, next) {
  try {
    const token = request.cookies?.[env.authCookieName];
    if (!token) {
      throw new HttpError(401, 'Authentication required.', { code: 'UNAUTHENTICATED' });
    }

    const payload = verifyAccessToken(token);
    if (!payload || typeof payload !== 'object' || typeof payload.sub !== 'string') {
      throw new HttpError(401, 'Authentication required.', { code: 'UNAUTHENTICATED' });
    }

    const user = await User.findById(payload.sub);
    if (!user) {
      throw new HttpError(401, 'Authentication required.', { code: 'UNAUTHENTICATED' });
    }

    request.user = user;
    return next();
  } catch (error) {
    if (error.statusCode) return next(error);
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      return next(new HttpError(401, 'Authentication required.', { code: 'UNAUTHENTICATED' }));
    }
    return next(error);
  }
}

export function requireRole(...roles) {
  return (request, _response, next) => {
    if (!request.user || !roles.includes(request.user.role)) {
      return next(new HttpError(403, 'You do not have permission to access this resource.', {
        code: 'FORBIDDEN',
      }));
    }
    return next();
  };
}
