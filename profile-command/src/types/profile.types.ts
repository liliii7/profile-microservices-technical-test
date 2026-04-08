export interface CreateProfileDto {
  name: string;
  lastName: string;
  cellphone: string;
  email: string;
  address: string;
}

export interface UpdateProfileDto {
  name?: string | undefined;
  lastName?: string | undefined;
  cellphone?: string | undefined;
  email?: string | undefined;
  address?: string | undefined;
}

export interface RefreshTokenDto {
  email: string;
}