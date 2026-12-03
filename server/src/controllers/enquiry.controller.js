import { Enquiry } from '../models/enquiry.model.js';
import { HttpError } from '../lib/http-error.js';

function readText(value, field, { required = false, maxLength }) {
  if (value === undefined || value === null) value = '';
  if (typeof value !== 'string') {
    throw new HttpError(400, `${field} must be a string.`);
  }

  const normalized = value.trim();
  if (required && !normalized) {
    throw new HttpError(400, `${field} is required.`);
  }
  if (normalized.length > maxLength) {
    throw new HttpError(400, `${field} must be ${maxLength} characters or fewer.`);
  }

  return normalized;
}

export function validateEnquiryPayload(body) {
  const enquiry = {
    name: readText(body?.name, 'name', { required: true, maxLength: 100 }),
    email: readText(body?.email, 'email', { required: true, maxLength: 254 }).toLowerCase(),
    company: readText(body?.company, 'company', { maxLength: 200 }),
    budget: readText(body?.budget, 'budget', { maxLength: 100 }),
    service: readText(body?.service, 'service', { maxLength: 100 }),
    message: readText(body?.message, 'message', { required: true, maxLength: 5000 }),
  };

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email)) {
    throw new HttpError(400, 'email must be a valid email address.');
  }

  return enquiry;
}

export async function createEnquiry(request, response) {
  const enquiry = await Enquiry.create(validateEnquiryPayload(request.body));

  response.status(201).json({
    success: true,
    data: {
      enquiry: {
        id: enquiry.id,
        status: enquiry.status,
        createdAt: enquiry.createdAt,
      },
    },
  });
}
