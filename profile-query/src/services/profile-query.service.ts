import { ProfileCommandClient } from "../clients/profile-command.client";

export class ProfileQueryService {
  constructor(private readonly profileCommandClient: ProfileCommandClient) {}

  async getOwnProfile(profileId: string) {
    return this.profileCommandClient.getProfileById(profileId);
  }

  async getAllProfiles() {
    return this.profileCommandClient.getAllProfiles();
  }
}