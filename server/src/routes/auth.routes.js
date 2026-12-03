import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { getCurrentUser, login, logout } from '../controllers/auth.controller.js';
import { HttpError } from '../lib/http-error.js';
import { asyncHandler } from '../middleware/async-handler.js';
import { protect, requireRole } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { loginSchema } from '../validators/auth.validator.js';

const router = Router();

const loginRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_request, _response, next) =>
    next(
      new HttpError(429, 'Too many login attempts. Please try again later.', {
        code: 'TOO_MANY_REQUESTS',
      })
    ),
});

router.post('/login', loginRateLimit, validate(loginSchema), asyncHandler(login));
router.post('/logout', logout);
router.get('/me', protect, requireRole('ADMIN'), getCurrentUser);

export default router;
