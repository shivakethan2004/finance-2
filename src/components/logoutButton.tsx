"use client";

import { useState } from "react";
import { Button } from "@/src/components/ui/button";
import { LogOut, Loader2 } from "lucide-react";
import { redirect, useRouter } from "next/navigation";
import { toast } from "sonner";
import { useAuthStore } from "../lib/store/authStore";

interface LogoutButtonProps {
  variant?:
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | "link";
  size?: "default" | "sm" | "lg" | "icon";
  className?: string;
}

export function LogoutButton({
  variant = "ghost",
  size = "default",
  className = "",
}: LogoutButtonProps) {
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const router = useRouter();
  const { logout } = useAuthStore();

  const handleLogout = () => {
    setIsLoggingOut(true);

    logout();

    toast.success("Logged out successfully");

    window.location.href = "/login";
  };

  return (
    <Button
      variant={variant}
      size={size}
      onClick={handleLogout}
      disabled={isLoggingOut}
      className={className}
    >
      {isLoggingOut ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Logging out...
        </>
      ) : (
        <>
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </>
      )}
    </Button>
  );
}
