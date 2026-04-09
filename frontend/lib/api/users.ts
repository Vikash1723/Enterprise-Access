"use client";

import { apiRequest, canUseMock } from "@/lib/api/client";
import { getStoredUsers, setStoredUsers } from "@/lib/storage";
import { User, UserFilters, UserFormValues } from "@/lib/types";

function applyFilters(users: User[], filters?: Partial<UserFilters>) {
  return users.filter((user) => {
    const matchesQuery =
      !filters?.query ||
      user.name.toLowerCase().includes(filters.query.toLowerCase()) ||
      user.email.toLowerCase().includes(filters.query.toLowerCase());
    const matchesRole = !filters?.role || filters.role === "all" || user.role === filters.role;
    const matchesStatus =
      !filters?.status || filters.status === "all" || user.status === filters.status;

    return matchesQuery && matchesRole && matchesStatus;
  });
}

export async function getUsers(filters?: Partial<UserFilters>) {
  const query = new URLSearchParams();

  if (filters?.query) query.set("search", filters.query);
  if (filters?.role && filters.role !== "all") query.set("role", filters.role);
  if (filters?.status && filters.status !== "all") query.set("status", filters.status);

  const path = query.size ? `/api/users?${query.toString()}` : "/api/users";

  try {
    return await apiRequest<User[]>(path);
  } catch (error) {
    if (!canUseMock()) {
      throw error;
    }

    return applyFilters(getStoredUsers(), filters);
  }
}

export async function getUser(id: string) {
  try {
    return await apiRequest<User>(`/api/users/${id}`);
  } catch (error) {
    if (!canUseMock()) {
      throw error;
    }

    const user = getStoredUsers().find((item) => item.id === id);
    if (!user) {
      throw new Error("User not found.");
    }

    return user;
  }
}

export async function createUser(payload: UserFormValues) {
  try {
    return await apiRequest<User>("/api/users", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  } catch (error) {
    if (!canUseMock()) {
      throw error;
    }

    const users = getStoredUsers();
    const newUser: User = {
      id: crypto.randomUUID(),
      name: payload.name,
      email: payload.email,
      password: payload.password,
      role: payload.role,
      status: payload.status,
      createdAt: new Date().toISOString(),
    };

    setStoredUsers([newUser, ...users]);
    return newUser;
  }
}

export async function updateUser(id: string, payload: UserFormValues) {
  try {
    return await apiRequest<User>(`/api/users/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    });
  } catch (error) {
    if (!canUseMock()) {
      throw error;
    }

    const users = getStoredUsers();
    const index = users.findIndex((item) => item.id === id);
    if (index < 0) {
      throw new Error("User not found.");
    }

    const updatedUser: User = {
      ...users[index],
      ...payload,
      password: payload.password || users[index].password,
    };

    const nextUsers = [...users];
    nextUsers[index] = updatedUser;
    setStoredUsers(nextUsers);
    return updatedUser;
  }
}

export async function deleteUser(id: string) {
  try {
    await apiRequest<void>(`/api/users/${id}`, {
      method: "DELETE",
    });
    return;
  } catch (error) {
    if (!canUseMock()) {
      throw error;
    }

    const users = getStoredUsers().filter((user) => user.id !== id);
    setStoredUsers(users);
  }
}
