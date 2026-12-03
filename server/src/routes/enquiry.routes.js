import { Router } from 'express';
import { createEnquiry } from '../controllers/enquiry.controller.js';
import { asyncHandler } from '../middleware/async-handler.js';

const router = Router();

router.post('/enquiries', asyncHandler(createEnquiry));

export default router;
