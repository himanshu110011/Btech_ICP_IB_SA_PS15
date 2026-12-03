import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Project, PROJECT_INDUSTRIES } from '../src/models/project.model.js';

test('projects default to unpublished and use the approved industry values', () => {
  const project = new Project({
    title: 'Test project',
    slug: 'test-project',
    industry: 'CAFE',
    summary: 'A test summary.',
    problem: 'A test problem.',
    solution: 'A test solution.',
    result: 'A test result.',
    coverImage: 'https://example.com/cover.jpg',
  });

  assert.equal(project.isPublished, false);
  assert.deepEqual(PROJECT_INDUSTRIES, [
    'REAL_ESTATE',
    'CAFE',
    'CLOTHING',
    'HEALTHCARE',
    'CRM',
    'ECOMMERCE',
    'OTHER',
  ]);
  assert.equal(project.validateSync(), undefined);
});

test('projects reject unsupported industry values', () => {
  const project = new Project({
    title: 'Test project',
    slug: 'test-project',
    industry: 'UNSUPPORTED',
    summary: 'A test summary.',
    problem: 'A test problem.',
    solution: 'A test solution.',
    result: 'A test result.',
    coverImage: 'https://example.com/cover.jpg',
  });

  assert.ok(project.validateSync()?.errors.industry);
});
