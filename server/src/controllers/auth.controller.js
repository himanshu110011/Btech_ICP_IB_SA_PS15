import { env } from '../config/env.js';
import { authenticate, createToken, safeUser } from '../services/auth.service.js';

export function cookieOptions() {
  return {
    httpOnly: true,
    secure: env.NODE_ENV === 'production',
    sameSite: env.NODE_ENV === 'production' ? 'none' : 'lax',
    maxAge: 24 * 60 * 60 * 1000,
    path: '/',
  };
}

export async function login(req, res) {
  const user = await authenticate(req.body.email, req.body.password);
  if (!user) {
    return res.status(401).json({ success: false, message: 'Invalid email or password' });
  }
  res.cookie('angaar_token', createToken(user), cookieOptions());
  return res.json({ success: true, message: 'Login successful', user: safeUser(user) });
}

export function me(req, res) {
  res.json({ success: true, user: req.user });
}

export function logout(req, res) {
  const options = cookieOptions();
  delete options.maxAge;
  res.clearCookie('angaar_token', options);
  res.json({ success: true, message: 'Logout successful' });
}
