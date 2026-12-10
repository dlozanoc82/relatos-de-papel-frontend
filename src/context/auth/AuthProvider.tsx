import { useEffect, useState, type ReactNode } from "react";
import { AuthContext } from "./AuthContext";
import { AUTH_STORAGE_KEY } from "../../constants/auth";
import { authenticateUser, getUserById } from "../../services/authService";
import type { User, UserCredentials } from "../../types/user";

interface AuthProviderProps {
  children: ReactNode;
}

const getInitialUser = (): User | null => {
  try {
    const storedUserId = localStorage.getItem(AUTH_STORAGE_KEY);

    if (!storedUserId) return null;

    const userId = Number(storedUserId);

    if (!Number.isSafeInteger(userId) || userId <= 0) {
      return null;
    }

    return getUserById(userId);
  } catch {
    return null;
  }
};

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(getInitialUser);

  const isAuthenticated = user !== null;

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(AUTH_STORAGE_KEY, String(user.id));
      } else {
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    } catch {
      console.warn("No se pudo persistir la sesión.");
    }
  }, [user]);

  const login = (credentials: UserCredentials): boolean => {
    const authenticatedUser = authenticateUser(credentials);
    if (!authenticatedUser) return false;
    setUser(authenticatedUser);
    return true;
  };

  const logout = (): void => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
