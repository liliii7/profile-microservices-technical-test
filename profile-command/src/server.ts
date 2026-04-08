import fs from "fs";
import https from "https";
import mongoose from "mongoose";
import app from "./app";
import { config } from "./config";

const startServer = async (): Promise<void> => {
  try {
    if (!config.mongoUri) {
      throw new Error("MONGODB_URI is not defined");
    }

    if (!config.tlsKeyPath || !config.tlsCertPath) {
      throw new Error("TLS certificate paths are not defined");
    }

    await mongoose.connect(config.mongoUri);
    console.log("MongoDB connected successfully");

    const httpsOptions = {
      key: fs.readFileSync(config.tlsKeyPath),
      cert: fs.readFileSync(config.tlsCertPath),
    };

    https.createServer(httpsOptions, app).listen(config.port, () => {
      console.log(
        `profile-command-service running securely on https://localhost:${config.port}`
      );
    });
  } catch (error) {
    console.error("Error starting server:", error);
    process.exit(1);
  }
};

startServer();