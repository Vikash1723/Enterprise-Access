export type UserRole = "admin" | "user";
export type UserStatus = "active" | "inactive";

export type User = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  createdAt: string;
  password?: string;
};

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
};

export type LoginPayload = {
  email: string;
  password: string;
};

export type RegisterPayload = {
  name: string;
  email: string;
  password: string;
  role?: UserRole;
  status?: UserStatus;
};

export type UserFormValues = {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  status: UserStatus;
};

export type UserFilters = {
  query: string;
  role: "all" | UserRole;
  status: "all" | UserStatus;
};

export type DashboardStats = {
  totalUsers: number;
  activeUsers: number;
  inactiveUsers: number;
  recentRegistrations: User[];
  roleBreakdown: Array<{
    label: string;
    value: number;
    color: string;
  }>;
};

export type AuthResponse = {
  token: string;
  user: AuthUser;
};
