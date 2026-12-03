import cors from 'cors';
import express from 'express';
import { env } from './config/env.js';
import { errorHandler, notFoundHandler } from './middleware/error-handler.js';
import healthRoutes from './routes/health.routes.js';
import projectRoutes from './routes/project.routes.js';
import enquiryRoutes from './routes/enquiry.routes.js';

const app = express();

app.use(cors({ origin: env.clientUrl }));
app.use(express.json());
app.use('/api/v1', healthRoutes);
app.use('/api/v1', projectRoutes);
app.use('/api/v1', enquiryRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
