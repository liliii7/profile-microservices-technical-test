import mongoose, { Schema, Document } from "mongoose";

export interface ProfileDocument extends Document {
  name: string;
  lastName: string;
  cellphone: string;
  email: string;
  address: string;
  createdAt: Date;
  updatedAt: Date;
}

const profileSchema = new Schema<ProfileDocument>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
    },
    cellphone: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    address: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

export const ProfileModel = mongoose.model<ProfileDocument>(
  "Profile",
  profileSchema
);