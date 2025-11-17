import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { User } from "@models/models";
import { requestOtp, verifyOtp as verifyOtpApi, getUser } from "@api/auth";
import { setAuthToken } from "@api/client";

interface AuthState {
  user: User | null;
  token: string | null;
  phoneNumber: string | null;
  loading: boolean;
  isLoggedIn: boolean;
  isNewUser: boolean;
  sendOtp: (phoneNumber: string) => Promise<void>;
  verifyOtp: (params: { code: string; name?: string }) => Promise<void>;
  bootstrap: () => Promise<void>;
  logout: () => Promise<void>;
  setUser: (user: User) => void;
}

type SetState<T> = (
  partial: T | Partial<T> | ((state: T) => T | Partial<T>),
  replace?: boolean,
) => void;
type GetState<T> = () => T;

const authStoreCreator = (set: SetState<AuthState>, get: GetState<AuthState>): AuthState => ({
      user: null,
      token: null,
      phoneNumber: null,
      loading: false,
      isLoggedIn: false,
      isNewUser: false,
      async sendOtp(phoneNumber: string) {
        set({ loading: true });
        try {
          await requestOtp(phoneNumber);
          set({ phoneNumber });
        } finally {
          set({ loading: false });
        }
      },
      async verifyOtp({ code, name }: { code: string; name?: string }) {
        const phoneNumber = get().phoneNumber;
        if (!phoneNumber) {
          throw new Error("Phone number not set");
        }
        set({ loading: true });
        try {
          const { user, token, isNewUser } = await verifyOtpApi({
            phoneNumber,
            code,
            name,
          });
          if (token) {
            setAuthToken(token);
          }
          set({ user, token: token ?? null, isLoggedIn: true, isNewUser });
        } finally {
          set({ loading: false });
        }
      },
      async bootstrap() {
        const { token, user } = get();
        if (token) {
          setAuthToken(token);
        }
        if (token && !user) {
          try {
            const fetchedUser = await getUser();
            set({ user: fetchedUser, isLoggedIn: true });
          } catch (error) {
            console.warn("Failed to bootstrap auth", error);
            set({ user: null, token: null, isLoggedIn: false });
          }
        } else if (user) {
          set({ isLoggedIn: true });
        }
      },
      async logout() {
        setAuthToken(null);
        await AsyncStorage.removeItem("auth-store");
        set({ user: null, token: null, phoneNumber: null, isLoggedIn: false });
      },
      setUser(user: User) {
        set({ user, isLoggedIn: true });
      },
  });

export const useAuthStore = create<AuthState>()(
  persist<AuthState>(
    authStoreCreator,
    {
      name: "auth-store",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state: AuthState) => ({
        token: state.token,
        user: state.user,
      }),
    },
  ),
);
