import assert from 'node:assert/strict';
import { test } from 'node:test';
import { User } from '../src/models/user.model.js';

test('admin user schema hides hashes, limits role, and enables timestamps', () => {
  const schema = User.schema;

  assert.equal(schema.path('passwordHash').options.select, false);
  assert.equal(schema.path('email').options.unique, true);
  assert.deepEqual(schema.path('role').enumValues, ['ADMIN']);
  assert.ok(schema.path('createdAt'));
  assert.ok(schema.path('updatedAt'));
});
