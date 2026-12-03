import { Router } from 'express';
import { getProjects, getProjectBySlug } from '../controllers/project.controller.js';

const router = Router();

// Public portfolio routes — no auth required.
router.get('/', getProjects);
router.get('/:slug', getProjectBySlug);

export default router;