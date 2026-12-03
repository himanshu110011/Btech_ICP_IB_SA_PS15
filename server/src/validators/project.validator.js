import { z } from 'zod';
import { INDUSTRIES, SLUG_REGEX } from '../models/Project.js';

export const DEFAULT_LIMIT = 9;
export const MAX_LIMIT = 24;
export const SORT_OPTIONS = ['order', '-order', 'newest', 'oldest', 'title'];

const INDUSTRY_MESSAGE = `Industry must be one of: ${INDUSTRIES.join(', ')}`;
const SORT_MESSAGE = `sort must be one of: ${SORT_OPTIONS.join(', ')}`;

/** GET /api/v1/projects */
export const listProjectsQuerySchema = z
  .object({
    industry: z
      .string()
      .refine((v) => INDUSTRIES.includes(v), { message: INDUSTRY_MESSAGE })
      .optional(),
    featured: z
      .string()
      .refine((v) => v === 'true' || v === 'false', {
        message: 'featured must be "true" or "false"',
      })
      .transform((v) => v === 'true')
      .optional(),
    page: z.coerce.number().int().min(1).max(10000).default(1),
    limit: z.coerce.number().int().min(1).max(MAX_LIMIT).default(DEFAULT_LIMIT),
    sort: z
      .string()
      .refine((v) => SORT_OPTIONS.includes(v), { message: SORT_MESSAGE })
      .default('order'),
  })
  .strict();

/** GET /api/v1/projects/:slug */
export const projectSlugParamSchema = z
  .object({
    slug: z.string().trim().min(1).max(140).regex(SLUG_REGEX, 'Invalid project slug'),
  })
  .strict();