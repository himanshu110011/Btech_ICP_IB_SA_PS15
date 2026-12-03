import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Enquiry, ENQUIRY_STATUSES } from '../src/models/enquiry.model.js';

test('enquiries default to NEW and keep the supported status values', () => {
  const enquiry = new Enquiry({
    name: 'Jordan Lee',
    email: 'jordan@example.com',
    message: 'I would like to discuss a project.',
  });

  assert.equal(enquiry.status, 'NEW');
  assert.deepEqual(ENQUIRY_STATUSES, ['NEW', 'READ', 'REPLIED', 'ARCHIVED']);
  assert.equal(enquiry.validateSync(), undefined);
});
