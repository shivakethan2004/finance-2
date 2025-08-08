import { create } from "zustand";
import { persist } from "zustand/middleware";
import Cookies from "js-cookie";

interface User {
  id?: number;
  username?: string;
  email?: string;
  registration_type?: "individual" | "organization";
  onboarding_complete?: boolean;
  access_token?: string;
}

interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  user: User | null;
  setAuthenticated: (isAuthenticated: boolean) => void;
  setUser: (user: User | null) => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  logout: () => void;
}

// Helper function to get initial state from cookies
const getInitialState = () => {
  const token = Cookies.get("access_token") || Cookies.get("accessToken");
  const registration_type = (Cookies.get("registration_type") ||
    Cookies.get("registrationType")) as
    | "individual"
    | "organization"
    | undefined;
  const is_onboarded = Cookies.get("is_onboarded") === "true";

  return {
    isAuthenticated: !!token,
    user: token
      ? {
          registration_type,
          onboarding_complete: is_onboarded,
        }
      : null,
  };
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      ...getInitialState(),
      isLoading: false,
      error: null,
      setAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
      setUser: (user) => set({ user }),
      setLoading: (isLoading) => set({ isLoading }),
      setError: (error) => set({ error }),
      logout: () => {
        Cookies.remove("access_token");
        Cookies.remove("accessToken");
        Cookies.remove("refresh_token");
        Cookies.remove("refreshToken");
        Cookies.remove("registration_type");
        Cookies.remove("registrationType");
        Cookies.remove("is_onboarded");
        Cookies.remove("role");
        Cookies.remove("slug");

        set({ isAuthenticated: false, error: null, user: null });
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        user: state.user,
      }),
    }
  )
);
