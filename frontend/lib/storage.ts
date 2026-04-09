"use client";

import { defaultMockAuthUser, mockUsers } from "@/lib/mock-data";
import { AuthResponse, User } from "@/lib/types";

const USERS_KEY = "alpha_users";
const AUTH_KEY = "alpha_auth";

function isBrowser() {
  return typeof window !== "undefined";
}

export function getStoredUsers(): User[] {
  if (!isBrowser()) {
    return mockUsers;
  }

  const raw = window.localStorage.getItem(USERS_KEY);
  if (!raw) {
    window.localStorage.setItem(USERS_KEY, JSON.stringify(mockUsers));
    return mockUsers;
  }

  try {
    return JSON.parse(raw) as User[];
  } catch {
    window.localStorage.setItem(USERS_KEY, JSON.stringify(mockUsers));
    return mockUsers;
  }
}

export function setStoredUsers(users: User[]) {
  if (isBrowser()) {
    window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }
}

export function getStoredAuth(): AuthResponse | null {
  if (!isBrowser()) {
    return null;
  }

  const raw = window.localStorage.getItem(AUTH_KEY);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as AuthResponse;
  } catch {
    return null;
  }
}

export function setStoredAuth(auth: AuthResponse) {
  if (isBrowser()) {
    window.localStorage.setItem(AUTH_KEY, JSON.stringify(auth));
  }
}

export function clearStoredAuth() {
  if (isBrowser()) {
    window.localStorage.removeItem(AUTH_KEY);
  }
}

export function getFallbackProfile() {
  return getStoredAuth()?.user ?? defaultMockAuthUser;
}
