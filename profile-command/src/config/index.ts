import dotenv from "dotenv";

dotenv.config();

export const config = {
  port: Number(process.env.PORT) || 4001,
  mongoUri: process.env.MONGODB_URI || "",
  jwtSecret: process.env.JWT_SECRET || "",
  apiKey: process.env.API_KEY || "",
  apiSecret: process.env.API_SECRET || "",
  tlsKeyPath: process.env.TLS_KEY_PATH || "./certs/server.key",
  tlsCertPath: process.env.TLS_CERT_PATH || "./certs/server.cert",
  nodeEnv: process.env.NODE_ENV || "development",
};