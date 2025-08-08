"use client";

import UserHomePage from "@/src/components/homepage/Individual";
import { OrganizationHome } from "@/src/components/homepage/organisation";
import { useAuthStore } from "@/src/lib/store/authStore";
import Cookies from "js-cookie";

export default function Home() {
  const { user } = useAuthStore();
  const registrationType =
    user?.registration_type ||
    Cookies.get("registration_type") ||
    Cookies.get("registrationType");
  const isIndividual = registrationType === "individual";

  return isIndividual ? <UserHomePage /> : <OrganizationHome />;
}
