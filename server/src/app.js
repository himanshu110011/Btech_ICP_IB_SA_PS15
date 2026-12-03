import cors from "cors";
import express from "express";
import helmet from "helmet";
import projectRoutes from "./routes/project.routes.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";

const app = express();
const allowedOrigins = process.env.CLIENT_ORIGIN
  ?.split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(helmet());
app.use(cors({ origin: allowedOrigins?.length ? allowedOrigins : "*" }));
app.use(express.json({ limit: "1mb" }));

app.use("/api/v1/projects", projectRoutes);
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
