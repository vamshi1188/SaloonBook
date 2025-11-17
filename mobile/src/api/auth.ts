import { apiClient, setAuthToken } from "./client";
import type { User } from "@models/models";

type VerifyOtpParams = {
  phoneNumber: string;
  code: string;
  name?: string;
};

type AuthResponse = {
  user: User;
  token?: string;
  isNewUser: boolean;
};

export const requestOtp = async (phoneNumber: string): Promise<void> => {
  await apiClient.post("/api/auth/send-otp", { phoneNumber });
};

export const verifyOtp = async ({ phoneNumber, code, name }: VerifyOtpParams): Promise<AuthResponse> => {
  await apiClient.post("/api/auth/verify-otp", { phoneNumber, code });

  try {
    const { data } = await apiClient.post<{ user: User; token?: string }>("/api/auth/login", {
      phoneNumber,
    });
    if (data.token) {
      setAuthToken(data.token);
    }
    return { user: data.user, token: data.token, isNewUser: false };
  } catch (error) {
    if (!name) {
      throw error;
    }
    const { data } = await apiClient.post<{ user: User; token?: string }>("/api/auth/register", {
      name,
      phoneNumber,
    });
    if (data.token) {
      setAuthToken(data.token);
    }
    return { user: data.user, token: data.token, isNewUser: true };
  }
};

export const getUser = async (): Promise<User> => {
  const { data } = await apiClient.get<{ user: User }>("/api/auth/me");
  return data.user;
};
