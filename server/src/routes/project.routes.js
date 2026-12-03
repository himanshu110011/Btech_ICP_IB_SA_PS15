import { Router } from 'express';
import { getProjectBySlug, listProjects } from '../controllers/project.controller.js';
import { asyncHandler } from '../middleware/async-handler.js';

const router = Router();

router.get('/projects', asyncHandler(listProjects));
router.get('/projects/:slug', asyncHandler(getProjectBySlug));

export default router;
