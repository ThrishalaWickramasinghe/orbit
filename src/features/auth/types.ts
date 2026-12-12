// The parts of a DummyJSON user that the app uses.
export type AuthUser = {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  image: string;
};

export type LoginRequest = {
  username: string;
  password: string;
};

export type LoginResponse = AuthUser & {
  accessToken: string;
  refreshToken: string;
};

export type RegisterRequest = {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  password: string;
};

// Keep only the profile fields, so tokens never end up inside the user object.
export function toAuthUser(user: AuthUser): AuthUser {
  const { id, username, firstName, lastName, email, image } = user;
  return { id, username, firstName, lastName, email, image };
}
