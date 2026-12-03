import Project from '../models/Project.js';

/** Only these fields ever leave the server for public requests. */
const PUBLIC_LIST_FIELDS =
  'title slug industry summary coverImage techStack featured year createdAt updatedAt';

const PUBLIC_DETAIL_FIELDS = `${PUBLIC_LIST_FIELDS} problem solution result gallery liveUrl clientName`;

const SORT_MAP = {
  order: { order: 1, createdAt: -1 },
  '-order': { order: -1, createdAt: -1 },
  newest: { createdAt: -1 },
  oldest: { createdAt: 1 },
  title: { title: 1, createdAt: -1 },
};

export async function listPublishedProjects({ industry, featured, page, limit, sort }) {
  // Published visibility is enforced HERE, at the database query level.
  const filter = { isPublished: true };

  if (industry) filter.industry = industry;
  if (typeof featured === 'boolean') filter.featured = featured;

  const skip = (page - 1) * limit;

  const [projects, total] = await Promise.all([
    Project.find(filter)
      .select(PUBLIC_LIST_FIELDS)
      .sort(SORT_MAP[sort] || SORT_MAP.order)
      .skip(skip)
      .limit(limit)
      .lean(),
    Project.countDocuments(filter),
  ]);

  return {
    projects,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}

export async function getPublishedProjectBySlug(slug) {
  return Project.findOne({ slug, isPublished: true })
    .select(PUBLIC_DETAIL_FIELDS)
    .lean();
}