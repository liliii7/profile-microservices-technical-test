import dotenv from "dotenv";

dotenv.config();

export const config = {
  port: Number(process.env.PORT) || 3001,
  jwtSecret: process.env.JWT_SECRET || "",
  apiKey: process.env.API_KEY || "",
  apiSecret: process.env.API_SECRET || "",
  profileCommandServiceUrl:
  process.env.PROFILE_COMMAND_SERVICE_URL || "https://localhost:4001",
  tlsKeyPath: process.env.TLS_KEY_PATH || "./certs/server.key",
  tlsCertPath: process.env.TLS_CERT_PATH || "./certs/server.cert",
  nodeEnv: process.env.NODE_ENV || "development",
};