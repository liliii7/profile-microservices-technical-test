import { Router } from "express";
import { ProfileRepository } from "../repositories/profile.respository";
import { ProfileService } from "../services/profile.service";
import { ProfileController } from "../controllers/profile.controller";
import { basicAuthMiddleware } from "../middlewares/basic-auth.middleware";
import { jwtAuthMiddleware } from "../middlewares/jwt-auth.middleware";

const router = Router();

const profileRepository = new ProfileRepository();
const profileService = new ProfileService(profileRepository);
const profileController = new ProfileController(profileService);

router.post("/profiles", basicAuthMiddleware, profileController.createProfile);
router.post("/auth/refresh-token",basicAuthMiddleware, profileController.refreshToken);

router.get("/profiles", basicAuthMiddleware, profileController.getAllProfiles);
router.get("/profiles/:id", basicAuthMiddleware, profileController.getProfileById);

router.put("/profiles/:id", jwtAuthMiddleware, profileController.updateProfile);
router.delete("/profiles/:id", jwtAuthMiddleware, profileController.deleteProfile);

export default router;