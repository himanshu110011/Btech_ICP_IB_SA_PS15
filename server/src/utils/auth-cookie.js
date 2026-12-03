import { env } from '../config/env.js';

export function getAuthCookieOptions() {
  return {
    httpOnly: true,
    secure: env.nodeEnv === 'production' || env.authCookieSameSite === 'none',
    sameSite: env.authCookieSameSite,
    path: '/',
    maxAge: env.authCookieMaxAgeMs,
  };
}

export function getClearAuthCookieOptions() {
  const { maxAge: _maxAge, ...options } = getAuthCookieOptions();
  return options;
}
