import { env } from '../config/env.js';

export function verifyRequestOrigin(req, res, next) {
  if (!['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) return next();
  const origin = req.get('origin');
  if (!origin) return next();
  if (origin !== env.CLIENT_URL) {
    return res.status(403).json({ success: false, message: 'Forbidden' });
  }
  next();
}
