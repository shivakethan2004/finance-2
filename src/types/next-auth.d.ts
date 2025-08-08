// src/types/next-auth.d.ts
import NextAuth from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id?: string;
      name?: string;
      email?: string;
      image?: string;
      accessToken?: string;
      refreshToken?: string;
      isNewUser?: boolean;
      registrationType?: string;
      isOnboarded?: boolean;
      role?: string;
      error?: string;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    accessToken?: string;
    refreshToken?: string;
    isNewUser?: boolean;
    registrationType?: string;
    isOnboarded?: boolean;
    role?: string;
    error?: string;
  }
}
