import bcrypt from 'bcryptjs';
import { env } from '../config/env.js';
import { HttpError } from '../lib/http-error.js';
import { User } from '../models/user.model.js';
import { getAuthCookieOptions, getClearAuthCookieOptions } from '../utils/auth-cookie.js';
import { signAccessToken, toPublicUser } from '../utils/auth-token.js';

const DUMMY_PASSWORD_HASH = '$2b$12$ARG7PvYcQYPlQ1LrTeJId.qlG7wX1DtVgVkxVlLeaoO917OCjYaA6';

export async function login(request, response) {
  const user = await User.findOne({ email: request.body.email }).select('+passwordHash');
  const passwordMatches = await bcrypt.compare(
    request.body.password,
    user?.passwordHash || DUMMY_PASSWORD_HASH
  );

  if (!user || user.role !== 'ADMIN' || !passwordMatches) {
    throw new HttpError(401, 'Invalid email or password', { code: 'INVALID_CREDENTIALS' });
  }

  const accessToken = signAccessToken(user);
  response.cookie(env.authCookieName, accessToken, getAuthCookieOptions());
  response.json({
    success: true,
    data: { user: toPublicUser(user) },
  });
}

export function logout(_request, response) {
  response.clearCookie(env.authCookieName, getClearAuthCookieOptions());
  response.json({
    success: true,
    data: {},
    message: 'Logged out successfully.',
  });
}

export function getCurrentUser(request, response) {
  response.json({
    success: true,
    data: { user: toPublicUser(request.user) },
  });
}
