"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Loader2, Eye, EyeOff } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  resetPasswordSchema,
  type ResetPasswordFormValues,
} from "@/src/lib/validations/auth";
import { toast } from "sonner";
import { authService } from "@/src/lib/api/authService";

export default function ResetPasswordPage({
  params,
}: {
  params: { uid: string; token: string };
}) {
  const router = useRouter();
  const [isValidToken, setIsValidToken] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [showPassword1, setShowPassword1] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      new_password1: "",
      new_password2: "",
    },
  });

  useEffect(() => {
    // In a real app, you might want to validate the token first
    // For now, we'll just simulate a loading state
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [params.uid, params.token]);

  const onSubmit = async (data: ResetPasswordFormValues) => {
    try {
      const response = await authService.resetPassword(
        data,
        params.uid,
        params.token
      );

      // Show success message from backend if available
      if (response && response.detail) {
        toast.success(response.detail);
      } else {
        toast.success("Password has been reset successfully");
      }

      router.push("/login");
    } catch (error: any) {
      console.error("Password reset error:", error);

      // Extract error message from backend response
      const errorMessage =
        error.response?.data?.detail ||
        error.response?.data?.non_field_errors?.[0] ||
        error.response?.data?.new_password1?.[0] ||
        error.response?.data?.new_password2?.[0] ||
        "Failed to reset password. Please try again.";

      toast.error(errorMessage);

      // If token is invalid, mark it as such
      if (error.response?.status === 400 && error.response?.data?.token) {
        setIsValidToken(false);
      }
    }
  };

  const togglePassword1 = () => setShowPassword1(!showPassword1);
  const togglePassword2 = () => setShowPassword2(!showPassword2);

  if (isLoading) {
    return (
      <div className="bg-white min-h-screen w-full flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <h2 className="text-xl font-semibold">
            Validating your reset link...
          </h2>
        </div>
      </div>
    );
  }

  if (!isValidToken) {
    return (
      <div className="bg-white min-h-screen w-full flex items-center justify-center">
        <div className="text-center max-w-md px-4">
          <h1 className="text-2xl font-bold mb-4">Invalid or Expired Link</h1>
          <p className="mb-6">
            The password reset link you clicked is invalid or has expired.
            Please request a new password reset link.
          </p>
          <Button
            onClick={() => router.push("/forgot-password")}
            className="bg-primary text-white"
          >
            Request New Link
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen w-full items-center flex justify-center">
      <div className="flex flex-col justify-center items-center min-w-[200px] w-full max-w-md px-4">
        <h1
          className="text-black font-semibold text-2xl md:text-4xl w-full text-center mb-2"
          style={{ fontFamily: "var(--dm-sans)" }}
        >
          Set new password
        </h1>
        <h2
          className="text-[#000000B2] font-semibold text-sm md:text-base mb-8"
          style={{ fontFamily: "var(--dm-sans)" }}
        >
          Create a new password for your account
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="w-full space-y-6">
          <div className="space-y-2">
            <Label
              htmlFor="new_password1"
              className="text-sm md:text-base text-[#000000B2] font-semibold"
            >
              New Password
            </Label>
            <div className="relative">
              <Input
                id="new_password1"
                type={showPassword1 ? "text" : "password"}
                className={`bg-[#F5F5F5] py-5 pr-10 ${
                  errors.new_password1 ? "border-red-500" : ""
                }`}
                {...register("new_password1")}
              />
              <button
                type="button"
                onClick={togglePassword1}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 focus:outline-none"
                tabIndex={-1}
              >
                {showPassword1 ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>
            {errors.new_password1 && (
              <p className="text-red-500 text-xs mt-1">
                {errors.new_password1.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="new_password2"
              className="text-sm md:text-base text-[#000000B2] font-semibold"
            >
              Confirm New Password
            </Label>
            <div className="relative">
              <Input
                id="new_password2"
                type={showPassword2 ? "text" : "password"}
                className={`bg-[#F5F5F5] py-5 pr-10 ${
                  errors.new_password2 ? "border-red-500" : ""
                }`}
                {...register("new_password2")}
              />
              <button
                type="button"
                onClick={togglePassword2}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 focus:outline-none"
                tabIndex={-1}
              >
                {showPassword2 ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>
            {errors.new_password2 && (
              <p className="text-red-500 text-xs mt-1">
                {errors.new_password2.message}
              </p>
            )}
          </div>

          <Button
            type="submit"
            className="w-full py-6 text-base bg-primary text-white"
            disabled={isSubmitting}
            style={{
              fontFamily: "var(--dm-sans)",
            }}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Resetting...
              </>
            ) : (
              "Reset Password"
            )}
          </Button>

          <Button
            type="button"
            onClick={() => router.push("/login")}
            className="w-full py-6 text-base bg-transparent hover:bg-[#f5f5f5] flex items-center justify-center gap-2"
          >
            <Image src="/icons/back.svg" alt="Back" width={24} height={24} />
            <span
              className="text-[#00000099] font-medium text-sm md:text-base"
              style={{ fontFamily: "var(--dm-sans)" }}
            >
              Back to login
            </span>
          </Button>
        </form>
      </div>
    </div>
  );
}
