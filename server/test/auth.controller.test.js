import assert from 'node:assert/strict';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { test } from 'node:test';

process.env.JWT_SECRET = process.env.JWT_SECRET || 'auth-controller-test-secret-with-at-least-32-chars';

const [{ login }, { User }] = await Promise.all([
  import('../src/controllers/auth.controller.js'),
  import('../src/models/user.model.js'),
]);

test('login returns the same generic invalid-credentials error for unknown email and wrong password', async () => {
  const originalFindOne = User.findOne;
  const user = new User({
    name: 'Admin',
    email: 'admin@example.com',
    passwordHash: await bcrypt.hash('correct-password', 12),
    role: 'ADMIN',
  });

  try {
    User.findOne = () => ({ select: async () => user });
    await assert.rejects(
      login({ body: { email: 'admin@example.com', password: 'wrong-password' } }, {}),
      { statusCode: 401, code: 'INVALID_CREDENTIALS', message: 'Invalid email or password' }
    );

    User.findOne = () => ({ select: async () => null });
    await assert.rejects(
      login({ body: { email: 'missing@example.com', password: 'wrong-password' } }, {}),
      { statusCode: 401, code: 'INVALID_CREDENTIALS', message: 'Invalid email or password' }
    );
  } finally {
    User.findOne = originalFindOne;
  }
});

test('successful login sets an httpOnly JWT cookie and omits the password hash', async () => {
  const originalFindOne = User.findOne;
  const user = new User({
    name: 'Admin',
    email: 'admin@example.com',
    passwordHash: await bcrypt.hash('correct-password', 12),
    role: 'ADMIN',
  });
  let cookie;
  let payload;
  const response = {
    cookie: (...args) => { cookie = args; },
    json: (body) => { payload = body; },
  };

  try {
    User.findOne = () => ({ select: async () => user });
    await login({ body: { email: 'admin@example.com', password: 'correct-password' } }, response);
  } finally {
    User.findOne = originalFindOne;
  }

  assert.equal(payload.success, true);
  assert.deepEqual(payload.data.user, {
    id: user.id,
    name: 'Admin',
    email: 'admin@example.com',
    role: 'ADMIN',
  });
  assert.equal(cookie[0], 'angaar_access');
  assert.equal(cookie[2].httpOnly, true);
  assert.equal(cookie[2].sameSite, 'lax');
  assert.equal(jwt.verify(cookie[1], process.env.JWT_SECRET).sub, user.id);
});
