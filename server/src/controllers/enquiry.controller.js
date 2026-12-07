import mongoose from 'mongoose';
import { ENQUIRY_STATUSES, Enquiry } from '../models/enquiry.model.js';
import { HttpError } from '../lib/http-error.js';
import { parsePositiveInteger } from '../utils/pagination.js';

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

export function parseEnquiryListQuery(query) {
  const page = parsePositiveInteger(query.page, 'page', 1);
  const limit = parsePositiveInteger(query.limit, 'limit', 20, 100);
  const filter = {};

  if (query.status && query.status !== 'ALL') {
    if (!ENQUIRY_STATUSES.includes(query.status)) {
      throw new HttpError(400, 'status must be one of the supported enquiry statuses.');
    }
    filter.status = query.status;
  }

  return { filter, page, limit };
}

export async function listEnquiries(request, response) {
  const { filter, page, limit } = parseEnquiryListQuery(request.query);
  const [enquiries, total] = await Promise.all([
    Enquiry.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Enquiry.countDocuments(filter),
  ]);

  response.json({
    success: true,
    data: {
      enquiries,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    },
  });
}

export async function updateEnquiryStatus(request, response) {
  const { id } = request.params;
  if (!mongoose.isValidObjectId(id)) {
    throw new HttpError(400, 'Invalid enquiry id.');
  }

  const nextStatus = request.body?.status;
  if (!ENQUIRY_STATUSES.includes(nextStatus)) {
    throw new HttpError(400, `status must be one of: ${ENQUIRY_STATUSES.join(', ')}.`);
  }

  const enquiry = await Enquiry.findByIdAndUpdate(
    id,
    { status: nextStatus },
    { new: true, runValidators: true }
  ).lean();

  if (!enquiry) {
    throw new HttpError(404, 'Enquiry not found.');
  }

  response.json({
    success: true,
    data: { enquiry },
  });
}
