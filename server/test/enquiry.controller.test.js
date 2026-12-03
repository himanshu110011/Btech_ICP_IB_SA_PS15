import assert from 'node:assert/strict';
import { test } from 'node:test';
import { validateEnquiryPayload } from '../src/controllers/enquiry.controller.js';

test('enquiry payload validates required fields and normalizes contact data', () => {
  assert.deepEqual(validateEnquiryPayload({
    name: '  Jordan Lee ',
    email: ' JORDAN@example.com ',
    company: ' Example Studio ',
    budget: 'Under ₹25,000',
    service: 'Web design',
    message: 'I would like to discuss a project.',
  }), {
    name: 'Jordan Lee',
    email: 'jordan@example.com',
    company: 'Example Studio',
    budget: 'Under ₹25,000',
    service: 'Web design',
    message: 'I would like to discuss a project.',
  });
});

test('enquiry payload rejects missing fields, invalid email, and oversized text', () => {
  assert.throws(() => validateEnquiryPayload({}), { statusCode: 400 });
  assert.throws(() => validateEnquiryPayload({
    name: 'Jordan',
    email: 'not-an-email',
    message: 'A project message.',
  }), { statusCode: 400 });
  assert.throws(() => validateEnquiryPayload({
    name: 'J'.repeat(101),
    email: 'jordan@example.com',
    message: 'A project message.',
  }), { statusCode: 400 });
});
