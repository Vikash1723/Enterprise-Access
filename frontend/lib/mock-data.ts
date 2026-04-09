import { AuthUser, User } from "@/lib/types";

export const mockUsers: User[] = [
  {
    id: "u1",
    name: "Aarav Sharma",
    email: "aarav@alpha.app",
    role: "admin",
    status: "active",
    createdAt: "2026-04-03T10:00:00.000Z",
    password: "admin123",
  },
  {
    id: "u2",
    name: "Diya Mehta",
    email: "diya@alpha.app",
    role: "user",
    status: "active",
    createdAt: "2026-04-05T12:30:00.000Z",
    password: "user123",
  },
  {
    id: "u3",
    name: "Rohan Patel",
    email: "rohan@alpha.app",
    role: "user",
    status: "inactive",
    createdAt: "2026-04-07T08:45:00.000Z",
    password: "user123",
  },
  {
    id: "u4",
    name: "Neha Kapoor",
    email: "neha@alpha.app",
    role: "user",
    status: "active",
    createdAt: "2026-04-08T14:05:00.000Z",
    password: "user123",
  },
];

export const defaultMockAuthUser: AuthUser = {
  id: "u1",
  name: "Aarav Sharma",
  email: "aarav@alpha.app",
  role: "admin",
  status: "active",
};
