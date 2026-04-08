import { Request, Response, NextFunction } from "express";
import { config } from "../config";

export const basicAuthMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      res.status(401).json({
        message: "Missing authorization header",
      });
      return;
    }

    const [scheme, credentials] = authHeader.split(" ");

    if (scheme !== "Basic" || !credentials) {
      res.status(401).json({
        message: "Missing or invalid Basic Authorization header",
      });
      return;
    }

    const decodedCredentials = Buffer.from(credentials, "base64").toString(
      "utf-8",
    );

    const [apiKey, apiSecret] = decodedCredentials.split(":");

    if (!apiKey || !apiSecret) {
      res.status(401).json({
        message: "Invalid Basic Auth credentials format",
      });
      return;
    }

    const isValidPair =
      apiKey === config.apiKey && apiSecret === config.apiSecret;

    if (!isValidPair) {
      res.status(401).json({
        message: "Invalid API key or secret",
      });
      return;
    }

    next();
  } catch (error) {
    res.status(500).json({
      message: "Error validating Basic Auth",
    });
  }
};
