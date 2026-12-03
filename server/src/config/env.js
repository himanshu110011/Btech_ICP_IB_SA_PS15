import 'dotenv/config';

const port = Number(process.env.PORT || 5000);
const nodeEnv = process.env.NODE_ENV || 'development';
const cookieSameSite = (process.env.AUTH_COOKIE_SAME_SITE || 'lax').toLowerCase();

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be an integer between 1 and 65535.');
}

export const env = {
  port,
  nodeEnv,
  mongoUri: process.env.MONGODB_URI || '',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  jwtSecret: process.env.JWT_SECRET || '',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '1d',
  authCookieName: process.env.AUTH_COOKIE_NAME || 'angaar_access',
  authCookieSameSite: cookieSameSite,
  authCookieMaxAgeMs: Number(process.env.AUTH_COOKIE_MAX_AGE_MS || 86400000),
  adminName: process.env.ADMIN_NAME || (nodeEnv === 'production' ? '' : 'Angaar Labs Admin'),
  adminEmail: (process.env.ADMIN_EMAIL || (nodeEnv === 'production' ? '' : 'admin@demo.com'))
    .trim()
    .toLowerCase(),
  adminPassword: process.env.ADMIN_PASSWORD || (nodeEnv === 'production' ? '' : 'Admin@123'),
};

export function validateEnv() {
  const missing = [];
  if (!env.mongoUri) missing.push('MONGODB_URI');
  if (!env.jwtSecret) missing.push('JWT_SECRET');
  if (!env.clientUrl) missing.push('CLIENT_URL');
  if (!env.adminName) missing.push('ADMIN_NAME');
  if (!env.adminEmail) missing.push('ADMIN_EMAIL');
  if (!env.adminPassword) missing.push('ADMIN_PASSWORD');
  if (missing.length) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}.`);
  }
  if (env.jwtSecret.length < 32) {
    throw new Error('JWT_SECRET must be at least 32 characters long.');
  }
  if (!['strict', 'lax', 'none'].includes(env.authCookieSameSite)) {
    throw new Error('AUTH_COOKIE_SAME_SITE must be strict, lax, or none.');
  }
  if (!Number.isSafeInteger(env.authCookieMaxAgeMs) || env.authCookieMaxAgeMs < 1) {
    throw new Error('AUTH_COOKIE_MAX_AGE_MS must be a positive integer.');
  }
  if (env.authCookieSameSite === 'none' && env.nodeEnv !== 'production') {
    throw new Error('AUTH_COOKIE_SAME_SITE=none requires NODE_ENV=production and secure cookies.');
  }
  if (!/^\d+(?:s|m|h|d|w|y)$/i.test(env.jwtExpiresIn)) {
    throw new Error('JWT_EXPIRES_IN must be a valid duration such as 15m or 1d.');
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(env.adminEmail)) {
    throw new Error('ADMIN_EMAIL must be a valid email address.');
  }
  if (env.nodeEnv === 'production' && env.adminPassword.length < 12) {
    throw new Error('ADMIN_PASSWORD must be at least 12 characters in production.');
  }
}
