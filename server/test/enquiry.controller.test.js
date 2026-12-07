import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  listEnquiries,
  parseEnquiryListQuery,
  updateEnquiryStatus,
  validateEnquiryPayload,
} from '../src/controllers/enquiry.controller.js';
import { Enquiry } from '../src/models/enquiry.model.js';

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

test('enquiry list query defaults and supports status and pagination filters', () => {
  assert.deepEqual(parseEnquiryListQuery({}), { filter: {}, page: 1, limit: 20 });
  assert.deepEqual(parseEnquiryListQuery({ status: 'ALL', page: '2', limit: '10' }), {
    filter: {},
    page: 2,
    limit: 10,
  });
  assert.deepEqual(parseEnquiryListQuery({ status: 'NEW', page: '1', limit: '5' }), {
    filter: { status: 'NEW' },
    page: 1,
    limit: 5,
  });
  assert.throws(() => parseEnquiryListQuery({ status: 'INVALID' }), { statusCode: 400 });
  assert.throws(() => parseEnquiryListQuery({ page: '0' }), { statusCode: 400 });
  assert.throws(() => parseEnquiryListQuery({ limit: '101' }), { statusCode: 400 });
});

test('listEnquiries returns paginated enquiries ordered by query result', async () => {
  const originalFind = Enquiry.find;
  const originalCount = Enquiry.countDocuments;
  const sampleEnquiries = [
    { _id: '507f1f77bcf86cd799439011', name: 'Asha', email: 'asha@example.com', message: 'Hi', status: 'NEW' },
  ];
  let payload;

  try {
    Enquiry.find = () => ({
      sort: () => ({
        skip: () => ({
          limit: () => ({
            lean: async () => sampleEnquiries,
          }),
        }),
      }),
    });
    Enquiry.countDocuments = async () => 1;

    await listEnquiries({ query: { status: 'NEW', page: '1', limit: '10' } }, { json: (body) => { payload = body; } });
  } finally {
    Enquiry.find = originalFind;
    Enquiry.countDocuments = originalCount;
  }

  assert.equal(payload.success, true);
  assert.deepEqual(payload.data.enquiries, sampleEnquiries);
  assert.deepEqual(payload.data.pagination, { page: 1, limit: 10, total: 1, totalPages: 1 });
});

test('updateEnquiryStatus validates id and status and updates the enquiry', async () => {
  await assert.rejects(
    updateEnquiryStatus({ params: { id: 'not-an-id' }, body: { status: 'READ' } }, {}),
    { statusCode: 400 }
  );
  await assert.rejects(
    updateEnquiryStatus({ params: { id: '507f1f77bcf86cd799439011' }, body: { status: 'BOGUS' } }, {}),
    { statusCode: 400 }
  );

  const originalUpdate = Enquiry.findByIdAndUpdate;
  let payload;
  const updatedDoc = { _id: '507f1f77bcf86cd799439011', name: 'Asha', status: 'REPLIED' };

  try {
    Enquiry.findByIdAndUpdate = () => ({ lean: async () => null });
    await assert.rejects(
      updateEnquiryStatus({ params: { id: '507f1f77bcf86cd799439011' }, body: { status: 'REPLIED' } }, {}),
      { statusCode: 404 }
    );

    Enquiry.findByIdAndUpdate = () => ({ lean: async () => updatedDoc });
    await updateEnquiryStatus(
      { params: { id: '507f1f77bcf86cd799439011' }, body: { status: 'REPLIED' } },
      { json: (body) => { payload = body; } }
    );
  } finally {
    Enquiry.findByIdAndUpdate = originalUpdate;
  }

  assert.deepEqual(payload, { success: true, data: { enquiry: updatedDoc } });
});
