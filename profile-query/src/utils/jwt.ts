import jwt from "jsonwebtoken";
import { config } from "../config";

interface TokenPayload {
  profileId: string;
  email: string;
}

export const verifyToken = (token: string): TokenPayload => {
  return jwt.verify(token, config.jwtSecret) as TokenPayload;
};