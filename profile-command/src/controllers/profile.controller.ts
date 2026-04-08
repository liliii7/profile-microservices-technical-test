import { Request, Response } from "express";
import { ProfileService } from "../services/profile.service";
import {
  createProfileSchema,
  updateProfileSchema,
} from "../utils/profile.validation";
import { generateToken } from "../utils/jwt";
import { AuthenticatedRequest } from "../middlewares/jwt-auth.middleware";
import { refreshTokenSchema } from "../utils/profile.validation";

export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  getAllProfiles = async (_req: Request, res: Response): Promise<void> => {
    try {
      const profiles = await this.profileService.getAllProfiles();

      res.status(200).json({
        message: "Profiles retrieved successfully",
        profiles,
      });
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

  createProfile = async (req: Request, res: Response): Promise<void> => {
    try {
      const validatedData = createProfileSchema.parse(req.body);

      const profile = await this.profileService.createProfile(validatedData);

      const token = generateToken({
        profileId: profile._id.toString(),
        email: profile.email,
      });

      res.status(201).json({
        message: "Profile created successfully",
        profile,
        token,
      });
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

  getProfileById = async (
    req: Request<{ id: string }>,
    res: Response,
  ): Promise<void> => {
    try {
      const { id } = req.params;

      const profile = await this.profileService.getProfileById(id);

      res.status(200).json({
        message: "Profile retrieved successfully",
        profile,
      });
    } catch (error) {
      if (error instanceof Error) {
        res.status(404).json({
          message: error.message,
        });
        return;
      }

      res.status(500).json({
        message: "Internal server error",
      });
    }
  };

  updateProfile = async (
    req: AuthenticatedRequest & Request<{ id: string }>,
    res: Response,
  ): Promise<void> => {
    try {
      const { id } = req.params;

      if (!req.user || req.user.profileId !== id) {
        res.status(403).json({
          message: "You are not allowed to update this profile",
        });
        return;
      }

      const validatedData = updateProfileSchema.parse(req.body);

      const updatedProfile = await this.profileService.updateProfile(
        id,
        validatedData,
      );

      res.status(200).json({
        message: "Profile updated successfully",
        profile: updatedProfile,
      });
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

  deleteProfile = async (
    req: AuthenticatedRequest & Request<{ id: string }>,
    res: Response,
  ): Promise<void> => {
    try {
      const { id } = req.params;

      if (!req.user || req.user.profileId !== id) {
        res.status(403).json({
          message: "You are not allowed to delete this profile",
        });
        return;
      }

      await this.profileService.deleteProfile(id);

      res.status(200).json({
        message: "Profile deleted successfully",
      });
    } catch (error) {
      if (error instanceof Error) {
        res.status(404).json({
          message: error.message,
        });
        return;
      }

      res.status(500).json({
        message: "Internal server error",
      });
    }
  };

  refreshToken = async (req: Request, res: Response): Promise<void> => {
    try {
      const validatedData = refreshTokenSchema.parse(req.body);

      const token = await this.profileService.refreshToken(validatedData.email);

      res.status(200).json({
        message: "Token refreshed successfully",
        token,
      });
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
