"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import Image from "next/image";
import { Button } from "@/src/components/ui/button";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

interface GoogleButtonProps {
  text: string;
  className?: string;
}

const GoogleButton = ({ text, className = "" }: GoogleButtonProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleGoogleSignIn = async () => {
    try {
      setIsLoading(true);
      const result = await signIn("google", {
        callbackUrl: "/registration-type",
        redirect: false,
      });

      if (result?.error) {
        console.error("Google sign-in error:", result.error);
      } else if (result?.url) {
        router.push(result.url);
      }
    } catch (error) {
      console.error("Google sign-in error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button
      variant="outline"
      className={`w-full py-6 flex items-center justify-center space-x-2 text-base ${className}`}
      onClick={handleGoogleSignIn}
      disabled={isLoading}
      style={{
        fontFamily: "var(--dm-sans)",
      }}
    >
      {isLoading ? (
        <Loader2 className="h-5 w-5 animate-spin mr-2" />
      ) : (
        <Image src="/icons/google.svg" alt="Google" width={20} height={20} />
      )}
      <span className="text-sm md:text-base text-[#00000099]">{text}</span>
    </Button>
  );
};

export default GoogleButton;
