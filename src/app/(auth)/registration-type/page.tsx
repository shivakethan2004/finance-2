"use client";

import { useSession } from "next-auth/react";
import { useState, useEffect } from "react";
import axios from "axios";
import { Card, CardContent } from "@/src/components/ui/card";
import { Building2, Loader2, User } from "lucide-react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

export default function VerifyEmailPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [loadingType, setLoadingType] = useState<
    null | "individual" | "organization"
  >(null);
  const [isCheckingUser, setIsCheckingUser] = useState(true);

  useEffect(() => {
    if (session?.user) {
      console.log("Session data:", session);

      if ((session as any).access_token) {
        Cookies.set("accessToken", (session as any).access_token);
      }

      if ((session as any).refresh_token) {
        Cookies.set("refreshToken", (session as any).refresh_token);
      }

      if (session.user.email) {
        Cookies.set("email", session.user.email);
      }

      if ((session as any).role) {
        Cookies.set("role", (session as any).role);
      }

      if ((session as any).is_onboarded) {
        Cookies.set("isOnboarded", (session as any).is_onboarded);
      }

      if ((session as any).registration_type) {
        Cookies.set("registrationType", (session as any).registration_type);
      }
    }
  }, [session]);

  useEffect(() => {
    if (status === "loading") {
      return;
    }

    if (status === "unauthenticated") {
      setIsCheckingUser(false);
      return;
    }

    if (session?.user && (session as any).registration_type) {
      if (
        (session as any).registration_type === "organization" &&
        !(session as any).is_onboarded
      ) {
        router.push("/onboarding/organizationDetails");
      } else if ((session as any).registration_type === "individual") {
        router.push("/admin");
      } else {
        router.push("/admin/dashboard");
      }
    } else {
      setIsCheckingUser(false);
    }
  }, [session, status, router]);

  const handleCardClick = async (type: "individual" | "organization") => {
    if (!session?.user?.email || loadingType) return;

    setLoadingType(type);

    try {
      const { data: response } = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/user/set-registration-type/`,
        {
          email: session.user.email,
          registration_type: type,
        }
      );

      // Update cookies with new information

      Cookies.set("registration_type", type);
      Cookies.set("is_onboarded", response?.is_onboarded || false);

      if (
        response?.registration_type === "organization" &&
        !response?.is_onboarded
      ) {
        router.push("/onboarding/organizationDetails");
      } else if (response?.registration_type === "individual") {
        router.push("/admin");
      } else {
        router.push("/admin/dashboard");
      }
    } catch (error) {
      console.error("Error setting registration type:", error);
    } finally {
      setLoadingType(null);
    }
  };

  if (isCheckingUser || status === "loading") {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <Loader2 className="h-8 w-8 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-lg space-y-8 text-center">
        <div className="space-y-6 mt-6">
          <h2 className="text-lg font-medium text-center">
            Do you want to continue as:
          </h2>

          <div className="grid grid-cols-2 gap-4">
            <Card
              className={`cursor-pointer hover:border-primary transition-colors ${
                loadingType === "individual"
                  ? "border-primary bg-primary/5"
                  : ""
              }`}
              onClick={() => handleCardClick("individual")}
            >
              <CardContent className="flex flex-col items-center justify-center p-6">
                {loadingType === "individual" ? (
                  <Loader2 className="h-12 w-12 text-primary mb-2 animate-spin" />
                ) : (
                  <User className="h-12 w-12 text-primary mb-2" />
                )}
                <h3 className="font-medium">Individual User</h3>
              </CardContent>
            </Card>

            <Card
              className={`cursor-pointer hover:border-primary transition-colors ${
                loadingType === "organization"
                  ? "border-primary bg-primary/5"
                  : ""
              }`}
              onClick={() => handleCardClick("organization")}
            >
              <CardContent className="flex flex-col items-center justify-center p-6">
                {loadingType === "organization" ? (
                  <Loader2 className="h-12 w-12 text-primary mb-2 animate-spin" />
                ) : (
                  <Building2 className="h-12 w-12 text-primary mb-2" />
                )}
                <h3 className="font-medium">Company User</h3>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
