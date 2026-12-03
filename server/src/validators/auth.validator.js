export function validateLogin(req, res, next) {
  const { email, password } = req.body ?? {};
  const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail);

  if (!validEmail || typeof password !== 'string' || password.length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Email and password are required',
    });
  }

  req.body = { email: normalizedEmail, password };
  next();
}
