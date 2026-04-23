import { apiClient, ApiResponse } from "../api/client";

// Types
export interface User {
  id: string;
  email: string;
  name: string;
  role: "admin" | "user";
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

// Auth Service
export class AuthService {
  // Login
  static async login(
    credentials: LoginCredentials
  ): Promise<ApiResponse<AuthResponse>> {
    return apiClient.post<AuthResponse>("/auth/login", credentials);
  }

  // Register
  static async register(
    data: RegisterData
  ): Promise<ApiResponse<AuthResponse>> {
    return apiClient.post<AuthResponse>("/auth/register", data);
  }

  // Logout
  static async logout(): Promise<ApiResponse<null>> {
    return apiClient.post<null>("/auth/logout");
  }

  // Get current user
  static async getCurrentUser(): Promise<ApiResponse<User>> {
    return apiClient.get<User>("/auth/me");
  }

  // Refresh token
  static async refreshToken(): Promise<ApiResponse<{ token: string }>> {
    return apiClient.post<{ token: string }>("/auth/refresh");
  }

  // Forgot password
  static async forgotPassword(email: string): Promise<ApiResponse<null>> {
    return apiClient.post<null>("/auth/forgot-password", { email });
  }

  // Reset password
  static async resetPassword(
    token: string,
    password: string
  ): Promise<ApiResponse<null>> {
    return apiClient.post<null>("/auth/reset-password", { token, password });
  }
}
