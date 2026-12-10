import { createContext } from "react";
import type { User, UserCredentials } from "../../types/user";

export interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  login: (credentials: UserCredentials) => boolean;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | undefined>(
  undefined,
);
