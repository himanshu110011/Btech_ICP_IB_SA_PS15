import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import helmet from 'helmet';
import { env } from './config/env.js';

// Routes
import authRoutes from './routes/auth.routes.js';
import healthRoutes from './routes/health.routes.js';
import projectRoutes from './routes/project.routes.js';

// Middlewares
import { verifyRequestOrigin } from './middleware/csrf.middleware.js';
import { errorHandler, notFound } from './middleware/error.middleware.js';

const app = express();

app.disable('x-powered-by');
app.use(helmet());
app.use(cors({ origin: env.CLIENT_URL, credentials: true })); // develop branch's CORS
app.use(express.json({ limit: '1mb' })); // increased limit for project data if needed
app.use(cookieParser());
app.use(verifyRequestOrigin);

// Mount Routes
app.use('/api/v1/health', healthRoutes);
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/projects', projectRoutes); // Added your Project API

app.use(notFound);
app.use(errorHandler);

export default app;