"use client";

import { useAuthStore } from "../store/authStore";
import { authService } from "../api/authService";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export async function logoutUser() {
  try {
    await authService.logout();
    toast.success("Logged out successfully");
  } catch (error) {
    console.error("Error during logout API call:", error);
    toast.error("Failed to logout properly");
  } finally {
    useAuthStore.getState().logout();
  }
}

export function useLogout() {
  const router = useRouter();

  const logout = async () => {
    await logoutUser();
    router.push("/login");
  };

  return logout;
}
