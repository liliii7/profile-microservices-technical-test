import { Response } from "express";
import { AuthenticatedRequest } from "../middlewares/jwt-auth.middleware";
import { ProfileQueryService } from "../services/profile-query.service";

export class ProfileQueryController {
  constructor(private readonly profileQueryService: ProfileQueryService) {}

  getOwnProfile = async (
    req: AuthenticatedRequest,
    res: Response,
  ): Promise<void> => {
    try {
      if (!req.user) {
        res.status(401).json({
          message: "Unauthorized",
        });
        return;
      }

      const profile = await this.profileQueryService.getOwnProfile(
        req.user.profileId,
      );

      res.status(200).json(profile);
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({
          message: error.message,
        });
        return;
      }

      res.status(500).json({
        message: "Internal server error",
      });
    }
  };

  getAllProfiles = async (
    _req: AuthenticatedRequest,
    res: Response,
  ): Promise<void> => {
    try {
      const profiles = await this.profileQueryService.getAllProfiles();

      res.status(200).json(profiles);
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({
          message: error.message,
        });
        return;
      }

      res.status(500).json({
        message: "Internal server error",
      });
    }
  };
}
