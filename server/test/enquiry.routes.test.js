import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import app from '../src/app.js';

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

test('contact endpoint rejects invalid enquiries before database persistence', async () => {
  const response = await fetch(`${baseUrl}/api/v1/enquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Jordan', email: 'invalid', message: 'Hello.' }),
  });

  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), {
    success: false,
    error: { code: 'VALIDATION_ERROR', message: 'email must be a valid email address.' },
  });
});

test('contact endpoint rejects malformed JSON with the shared API error format', async () => {
  const response = await fetch(`${baseUrl}/api/v1/enquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{',
  });

  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), {
    success: false,
    error: { code: 'VALIDATION_ERROR', message: 'Invalid JSON request body.' },
  });
});

test('admin enquiry list and status endpoints require authentication', async () => {
  const listResponse = await fetch(`${baseUrl}/api/v1/enquiries`);
  assert.equal(listResponse.status, 401);
  assert.deepEqual(await listResponse.json(), {
    success: false,
    error: { code: 'UNAUTHENTICATED', message: 'Authentication required.' },
  });

  const patchResponse = await fetch(`${baseUrl}/api/v1/enquiries/507f1f77bcf86cd799439011/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status: 'READ' }),
  });
  assert.equal(patchResponse.status, 401);
  assert.deepEqual(await patchResponse.json(), {
    success: false,
    error: { code: 'UNAUTHENTICATED', message: 'Authentication required.' },
  });
});
