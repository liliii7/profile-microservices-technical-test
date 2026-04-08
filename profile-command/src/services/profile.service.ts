import { ProfileRepository } from "../repositories/profile.respository";
import { CreateProfileDto, UpdateProfileDto } from "../types/profile.types";
import { generateToken } from "../utils/jwt";

export class ProfileService {
  constructor(private readonly profileRepository: ProfileRepository) {}

  async getAllProfiles() {
    return this.profileRepository.findAll();
  }

  async createProfile(data: CreateProfileDto) {
    const existingProfile = await this.profileRepository.findByEmail(
      data.email,
    );

    if (existingProfile) {
      throw new Error("A profile with this email already exists");
    }

    const profile = await this.profileRepository.create(data);

    return profile;
  }

  async getProfileById(id: string) {
    const profile = await this.profileRepository.findById(id);

    if (!profile) {
      throw new Error("Profile not found");
    }

    return profile;
  }

  async updateProfile(id: string, data: UpdateProfileDto) {
    if (data.email) {
      const existingProfile = await this.profileRepository.findByEmail(
        data.email,
      );

      if (existingProfile && existingProfile._id.toString() !== id) {
        throw new Error("A profile with this email already exists");
      }
    }

    const updatedProfile = await this.profileRepository.updateById(id, data);

    if (!updatedProfile) {
      throw new Error("Profile not found");
    }

    return updatedProfile;
  }

  async deleteProfile(id: string) {
    const deletedProfile = await this.profileRepository.deleteById(id);

    if (!deletedProfile) {
      throw new Error("Profile not found");
    }

    return deletedProfile;
  }

  async refreshToken(email: string) {
    const profile = await this.profileRepository.findByEmail(email);

    if (!profile) {
      throw new Error("Profile not found");
    }

    const token = generateToken({
      profileId: profile._id.toString(),
      email: profile.email,
    });

    return token;
  }
}
