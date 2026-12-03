import {
  listPublishedProjects,
  getPublishedProjectBySlug,
} from '../services/project.service.js';
import {
  listProjectsQuerySchema,
  projectSlugParamSchema,
} from '../validators/project.validator.js';

const httpError = (statusCode, message, code, extra = {}) => {
  const err = new Error(message);
  err.statusCode = statusCode;
  err.code = code;
  return Object.assign(err, extra);
};

export async function getProjects(req, res, next) {
  try {
    const parsed = listProjectsQuerySchema.safeParse(req.query);

    if (!parsed.success) {
      throw httpError(400, 'Invalid query parameters', 'VALIDATION_ERROR', {
        issues: parsed.error.issues.map((i) => ({
          field: i.path.join('.') || 'query',
          message: i.message,
        })),
      });
    }

    const { projects, pagination } = await listPublishedProjects(parsed.data);

    return res.status(200).json({
      success: true,
      message: 'Projects retrieved successfully',
      data: { projects, pagination },
    });
  } catch (err) {
    return next(err);
  }
}

export async function getProjectBySlug(req, res, next) {
  try {
    const parsed = projectSlugParamSchema.safeParse(req.params);

    // Malformed slugs are treated as "not found" so we never reveal
    // whether a project exists or is just unpublished.
    if (!parsed.success) {
      throw httpError(404, 'Project not found', 'PROJECT_NOT_FOUND');
    }

    const project = await getPublishedProjectBySlug(parsed.data.slug);

    if (!project) {
      throw httpError(404, 'Project not found', 'PROJECT_NOT_FOUND');
    }

    return res.status(200).json({
      success: true,
      message: 'Project retrieved successfully',
      data: { project },
    });
  } catch (err) {
    return next(err);
  }
}