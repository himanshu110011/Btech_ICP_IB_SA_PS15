import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import app from '../src/app.js';
import { requireRole } from '../src/middleware/auth.js';

let server;
let baseUrl;

before(async () => {
  server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
});

test('admin session endpoint requires an authenticated cookie', async () => {
  const response = await fetch(`${baseUrl}/api/v1/auth/me`);

  assert.equal(response.status, 401);
  assert.deepEqual(await response.json(), {
    success: false,
    error: { code: 'UNAUTHENTICATED', message: 'Authentication required.' },
  });
});

test('role middleware forbids users without the required role', async () => {
  let receivedError;
  requireRole('ADMIN')({ user: { role: 'EDITOR' } }, {}, (error) => {
    receivedError = error;
  });

  assert.equal(receivedError.statusCode, 403);
  assert.equal(receivedError.code, 'FORBIDDEN');
});

test('logout clears the configured httpOnly cookie', async () => {
  const response = await fetch(`${baseUrl}/api/v1/auth/logout`, { method: 'POST' });

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    success: true,
    data: {},
    message: 'Logged out successfully.',
  });
  assert.match(response.headers.get('set-cookie'), /HttpOnly/i);
  assert.match(response.headers.get('set-cookie'), /Expires=Thu, 01 Jan 1970/i);
});

test('login validates request body and returns field details', async () => {
  const response = await fetch(`${baseUrl}/api/v1/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'not-an-email', password: '' }),
  });

  assert.equal(response.status, 400);
  const payload = await response.json();
  assert.equal(payload.success, false);
  assert.equal(payload.error.code, 'VALIDATION_ERROR');
  assert.equal(payload.error.message, 'Request validation failed.');
  assert.deepEqual(payload.error.details.map(({ path }) => path), ['email', 'password']);
});

test('login is rate-limited after ten requests in the window', async () => {
  const statuses = [];
  for (let attempt = 0; attempt < 11; attempt += 1) {
    const response = await fetch(`${baseUrl}/api/v1/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Forwarded-For': '198.51.100.55',
      },
      body: JSON.stringify({ email: 'bad', password: '' }),
    });
    statuses.push(response.status);
    if (attempt === 10) {
      assert.deepEqual(await response.json(), {
        success: false,
        error: {
          code: 'TOO_MANY_REQUESTS',
          message: 'Too many login attempts. Please try again later.',
        },
      });
    } else {
      await response.arrayBuffer();
    }
  }

  assert.deepEqual(statuses, [...Array(10).fill(400), 429]);
});
