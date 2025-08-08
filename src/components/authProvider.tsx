"use client";

import type React from "react";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore } from "../lib/store/authStore";

interface AuthProviderProps {
  children: React.ReactNode;
}

const publicRoutes = [
  "/login",
  "/signUp",
  "/forgot-password",
  "/verify-email",
  "/reset-password",
];

const onboardingRoutes = [
  "/onboarding/organizationDetails",
  "/onboarding/compliance",
  "/onboarding/uploadDocs",
];

export function AuthProvider({ children }: AuthProviderProps) {
  const { isAuthenticated, user } = useAuthStore();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      if (publicRoutes.some((route) => pathname?.startsWith(route))) {
        return;
      }

      if (!isAuthenticated) {
        router.push("/login");
      } else if (user) {
        handleRedirection(user, pathname);
      }
    };

    checkAuth();
  }, [isAuthenticated, pathname, router, user]);

  const handleRedirection = (userData: any, currentPath: string | null) => {
    if (
      userData.registration_type === "individual" &&
      onboardingRoutes.some((route) => currentPath?.startsWith(route))
    ) {
      router.push("/dashboard");
      return;
    }

    // if (
    //   userData.registration_type === "organization" &&
    //   !userData.onboarding_complete &&
    //   !onboardingRoutes.some((route) => currentPath?.startsWith(route)) &&
    //   currentPath !== "/dashboard"
    // ) {
    //   router.push("/onboarding/organizationDetails");
    //   return;
    // }

    if (
      userData.registration_type === "organization" &&
      userData.onboarding_complete &&
      onboardingRoutes.some((route) => currentPath?.startsWith(route))
    ) {
      router.push("/dashboard");
      return;
    }
  };

  return <>{children}</>;
}
