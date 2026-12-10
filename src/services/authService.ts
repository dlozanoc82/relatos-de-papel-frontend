import { USERS_MOCK } from "../mocks/users.mock.js";
import type { User, UserCredentials } from "../types/user";

export const authenticateUser = (credentials: UserCredentials): User | null => {
  const email = credentials.email.trim().toLowerCase();

  const user = USERS_MOCK.find(
    (user) =>
      user.email.toLowerCase() === email &&
      user.password === credentials.password,
  );

  if (!user) return null;

  const { password, ...authenticatedUser } = user;

  return authenticatedUser;
};

export const getUserById = (id: number): User | null => {
  const user = USERS_MOCK.find((user) => user.id === id);

  if (!user) return null;

  const { password, ...authenticatedUser } = user;

  return authenticatedUser;
};
