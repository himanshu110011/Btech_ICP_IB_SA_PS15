import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseProjectListQuery } from '../src/controllers/project.controller.js';

test('project list query defaults to published projects and a bounded page size', () => {
  assert.deepEqual(parseProjectListQuery({}), {
    filter: { isPublished: true },
    page: 1,
    limit: 12,
  });
});

test('project list query accepts industry, featured, and pagination filters', () => {
  assert.deepEqual(parseProjectListQuery({
    industry: 'CAFE',
    featured: 'false',
    page: '2',
    limit: '24',
  }), {
    filter: { isPublished: true, industry: 'CAFE', featured: false },
    page: 2,
    limit: 24,
  });
});

test('project list query rejects invalid filters and pagination', () => {
  for (const query of [
    { industry: 'UNKNOWN' },
    { featured: 'yes' },
    { page: '0' },
    { limit: '101' },
  ]) {
    assert.throws(() => parseProjectListQuery(query), { statusCode: 400 });
  }
});
