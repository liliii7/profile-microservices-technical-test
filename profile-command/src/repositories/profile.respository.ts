import { ProfileModel, ProfileDocument } from "../models/profile.model";
import { CreateProfileDto, UpdateProfileDto } from "../types/profile.types";

export class ProfileRepository {
  async findAll(): Promise<ProfileDocument[]> {
    return ProfileModel.find().sort({ createdAt: -1 });
  }

  async findByEmail(email: string): Promise<ProfileDocument | null> {
    return ProfileModel.findOne({ email });
  }

  async findById(id: string): Promise<ProfileDocument | null> {
    return ProfileModel.findById(id);
  }

  async create(data: CreateProfileDto): Promise<ProfileDocument> {
    return ProfileModel.create(data);
  }

  async updateById(
    id: string,
    data: UpdateProfileDto,
  ): Promise<ProfileDocument | null> {
    return ProfileModel.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    });
  }

  async deleteById(id: string): Promise<ProfileDocument | null> {
    return ProfileModel.findByIdAndDelete(id);
  }
}
