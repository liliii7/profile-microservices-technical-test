import express from "express";
import cors from "cors";
import helmet from "helmet";

import healthRoutes from "./routes/health.routes";
import profileQueryRoutes from "./routes/profile-query.routes";

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use(healthRoutes);
app.use(profileQueryRoutes);

export default app;