"use client";

import { apiRequest, canUseMock } from "@/lib/api/client";
import { defaultMockAuthUser } from "@/lib/mock-data";
import {
  clearStoredAuth,
  getFallbackProfile,
  getStoredAuth,
  getStoredUsers,
  setStoredAuth,
  setStoredUsers,
} from "@/lib/storage";
import { AuthResponse, LoginPayload, RegisterPayload, User } from "@/lib/types";

export async function login(payload: LoginPayload): Promise<AuthResponse> {
  try {
    const response = await apiRequest<AuthResponse>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    setStoredAuth(response);
    return response;
  } catch (error) {
    if (!canUseMock()) {
      throw error;
    }

    const users = getStoredUsers();
    const user = users.find(
      (item) => item.email.toLowerCase() === payload.email.toLowerCase(),
    );

    if (!user || (user.password && user.password !== payload.password)) {
      throw new Error("Invalid email or password.");
    }

    const auth = {
      token: "mock-jwt-token",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
      },
    };

    setStoredAuth(auth);
    return auth;
  }
}

export async function register(payload: RegisterPayload): Promise<AuthResponse> {
  try {
    const response = await apiRequest<AuthResponse>("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    setStoredAuth(response);
    return response;
  } catch (error) {
    if (!canUseMock()) {
      throw error;
    }

    const users = getStoredUsers();
    const exists = users.some(
      (user) => user.email.toLowerCase() === payload.email.toLowerCase(),
    );

    if (exists) {
      throw new Error("User with this email already exists.");
    }

    const newUser: User = {
      id: crypto.randomUUID(),
      name: payload.name,
      email: payload.email,
      password: payload.password,
      role: payload.role ?? "user",
      status: payload.status ?? "active",
      createdAt: new Date().toISOString(),
    };

    setStoredUsers([newUser, ...users]);

    const auth = {
      token: "mock-jwt-token",
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        status: newUser.status,
      },
    };

    setStoredAuth(auth);
    return auth;
  }
}

export async function getProfile() {
  try {
    return await apiRequest<AuthResponse["user"]>("/api/auth/profile");
  } catch (error) {
    if (!canUseMock()) {
      throw error;
    }

    return getStoredAuth()?.user ?? getFallbackProfile() ?? defaultMockAuthUser;
  }
}

export function logout() {
  clearStoredAuth();
}
