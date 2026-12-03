import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { findActiveAdmin, safeUser } from '../services/auth.service.js';

export async function authenticate(req, res, next) {
  try {
    const token = req.cookies?.angaar_token;
    if (!token) return res.status(401).json({ success: false, message: 'Authentication required' });
    const payload = jwt.verify(token, env.JWT_SECRET);
    const user = await findActiveAdmin(payload.sub);
    if (!user) return res.status(401).json({ success: false, message: 'Authentication required' });
    req.user = safeUser(user);
    next();
  } catch {
    return res.status(401).json({ success: false, message: 'Authentication required' });
  }
}

export function requireAdmin(req, res, next) {
  if (req.user?.role !== 'ADMIN') {
    return res.status(403).json({ success: false, message: 'Forbidden' });
  }
  next();
}
