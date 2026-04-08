import { Router } from "express";
import { jwtAuthMiddleware } from "../middlewares/jwt-auth.middleware";
import { ProfileCommandClient } from "../clients/profile-command.client";
import { ProfileQueryService } from "../services/profile-query.service";
import { ProfileQueryController } from "../controllers/profile-query.controller";

const router = Router();

const profileCommandClient = new ProfileCommandClient();
const profileQueryService = new ProfileQueryService(profileCommandClient);
const profileQueryController = new ProfileQueryController(profileQueryService);

router.get("/profiles/me", jwtAuthMiddleware, profileQueryController.getOwnProfile);
router.get("/profiles", jwtAuthMiddleware, profileQueryController.getAllProfiles);

export default router;