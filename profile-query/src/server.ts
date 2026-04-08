import fs from "fs";
import https from "https";
import app from "./app";
import { config } from "./config";

const startServer = async (): Promise<void> => {
  try {
    if (!config.tlsKeyPath || !config.tlsCertPath) {
      throw new Error("TLS certificate paths are not defined");
    }

    const httpsOptions = {
      key: fs.readFileSync(config.tlsKeyPath),
      cert: fs.readFileSync(config.tlsCertPath),
    };

    https.createServer(httpsOptions, app).listen(config.port, () => {
      console.log(
        `profile-query-service running securely on https://localhost:${config.port}`,
      );
    });
  } catch (error) {
    console.error("Error starting query service:", error);
    process.exit(1);
  }
};

startServer();
