import cors from 'cors';
import cookieParser from 'cookie-parser';
import express from 'express';
import helmet from 'helmet';
import { env } from './config/env.js';
import { errorHandler, notFoundHandler } from './middleware/error-handler.js';
import healthRoutes from './routes/health.routes.js';
import projectRoutes from './routes/project.routes.js';
import enquiryRoutes from './routes/enquiry.routes.js';
import authRoutes from './routes/auth.routes.js';

const app = express();

app.set('trust proxy', 1);
app.use(helmet());
app.use(cors({ origin: env.clientUrl, credentials: true }));
app.use(express.json({ limit: '10kb' }));
app.use(cookieParser());
app.use('/api/v1', healthRoutes);
app.use('/api/v1', projectRoutes);
app.use('/api/v1', enquiryRoutes);
app.use('/api/v1/auth', authRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
