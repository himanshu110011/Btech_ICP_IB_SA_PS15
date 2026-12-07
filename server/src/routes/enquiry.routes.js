import { Router } from 'express';
import {
  createEnquiry,
  listEnquiries,
  updateEnquiryStatus,
} from '../controllers/enquiry.controller.js';
import { asyncHandler } from '../middleware/async-handler.js';
import { protect, requireRole } from '../middleware/auth.js';

const router = Router();

router.post('/enquiries', asyncHandler(createEnquiry));
router.get('/enquiries', protect, requireRole('ADMIN'), asyncHandler(listEnquiries));
router.patch('/enquiries/:id/status', protect, requireRole('ADMIN'), asyncHandler(updateEnquiryStatus));

export default router;
