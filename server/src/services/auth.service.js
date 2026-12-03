import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import User from '../models/User.js';

export function safeUser(user) {
  return { id: user.id, name: user.name, email: user.email, role: user.role };
}

export async function authenticate(email, password) {
  const user = await User.findOne({ email: email.toLowerCase() })
    .select('+passwordHash');
  if (!user || !user.isActive || user.role !== 'ADMIN') return null;
  const matches = await bcrypt.compare(password, user.passwordHash);
  return matches ? user : null;
}

export function createToken(user) {
  return jwt.sign({ sub: user.id, role: user.role }, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN,
  });
}

export async function findActiveAdmin(userId) {
  return User.findOne({ _id: userId, isActive: true, role: 'ADMIN' });
}
