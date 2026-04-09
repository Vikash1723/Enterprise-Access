"use client";

import type { ReactNode } from "react";
import { createContext, useContext, useState } from "react";
import {
  getProfile,
  login as loginRequest,
  logout as logoutRequest,
  register as registerRequest,
} from "@/lib/api/auth";
import { getStoredAuth } from "@/lib/storage";
import { AuthResponse, LoginPayload, RegisterPayload } from "@/lib/types";

type AuthContextValue = {
  auth: AuthResponse | null;
  isLoading: boolean;
  login: (payload: LoginPayload) => Promise<AuthResponse>;
  register: (payload: RegisterPayload) => Promise<AuthResponse>;
  logout: () => void;
  refreshProfile: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [auth, setAuth] = useState<AuthResponse | null>(() => getStoredAuth());
  const [isLoading] = useState(false);

  async function handleLogin(payload: LoginPayload) {
    const response = await loginRequest(payload);
    setAuth(response);
    return response;
  }

  async function handleRegister(payload: RegisterPayload) {
    const response = await registerRequest(payload);
    setAuth(response);
    return response;
  }

  function handleLogout() {
    logoutRequest();
    setAuth(null);
  }

  async function refreshProfile() {
    if (!auth) {
      return;
    }

    const profile = await getProfile();
    setAuth({
      ...auth,
      user: profile,
    });
  }

  return (
    <AuthContext.Provider
      value={{
        auth,
        isLoading,
        login: handleLogin,
        register: handleRegister,
        logout: handleLogout,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
