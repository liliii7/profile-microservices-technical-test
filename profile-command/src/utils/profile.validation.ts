import { z } from "zod";

export const createProfileSchema = z.object({
  name: z.string().min(1, "Name is required"),
  lastName: z.string().min(1, "Last name is required"),
  cellphone: z.string().min(1, "Cellphone is required"),
  email: z.string().email("Invalid email format"),
  address: z.string().min(1, "Address is required"),
});

export const updateProfileSchema = z.object({
  name: z.string().min(1).optional(),
  lastName: z.string().min(1).optional(),
  cellphone: z.string().min(1).optional(),
  email: z.string().email("Invalid email format").optional(),
  address: z.string().min(1).optional(),
});

export const refreshTokenSchema = z.object({
  email: z.string().email("Invalid email format"),
});