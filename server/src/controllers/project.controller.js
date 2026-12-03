import { HttpError } from '../lib/http-error.js';
import { PROJECT_INDUSTRIES, Project } from '../models/project.model.js';

function parsePositiveInteger(value, name, defaultValue, maximum = Number.MAX_SAFE_INTEGER) {
  if (value === undefined) return defaultValue;
  if (!/^[1-9]\d*$/.test(value)) {
    throw new HttpError(400, `${name} must be a positive integer.`);
  }

  const parsed = Number(value);
  if (!Number.isSafeInteger(parsed) || parsed > maximum) {
    throw new HttpError(400, `${name} must be no greater than ${maximum}.`);
  }

  return parsed;
}

export function parseProjectListQuery(query) {
  const page = parsePositiveInteger(query.page, 'page', 1);
  const limit = parsePositiveInteger(query.limit, 'limit', 12, 100);
  const filter = { isPublished: true };

  if (query.industry && query.industry !== 'ALL') {
    if (!PROJECT_INDUSTRIES.includes(query.industry)) {
      throw new HttpError(400, 'industry must be one of the supported industry values.');
    }
    filter.industry = query.industry;
  }

  if (query.featured !== undefined) {
    if (query.featured !== 'true' && query.featured !== 'false') {
      throw new HttpError(400, 'featured must be true or false.');
    }
    filter.featured = query.featured === 'true';
  }

  return { filter, page, limit };
}

export async function listProjects(request, response) {
  const { filter, page, limit } = parseProjectListQuery(request.query);
  const [projects, total] = await Promise.all([
    Project.find(filter)
      .sort({ featured: -1, createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Project.countDocuments(filter),
  ]);

  response.json({
    success: true,
    data: {
      projects,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    },
  });
}

export async function getProjectBySlug(request, response) {
  const project = await Project.findOne({
    slug: request.params.slug,
    isPublished: true,
  }).lean();

  if (!project) {
    throw new HttpError(404, 'Project not found.');
  }

  response.json({
    success: true,
    data: { project },
  });
}
