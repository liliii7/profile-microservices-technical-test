import express from "express";
import cors from "cors";
import helmet from "helmet";

import healthRoutes from "./routes/health.routes";
import profileRoutes from "./routes/profile.routes";

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use(healthRoutes);
app.use(profileRoutes);

export default app;