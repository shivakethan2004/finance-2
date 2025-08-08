"use client";
import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  forgotPasswordSchema,
  resetPasswordSchema,
  type ForgotPasswordFormValues,
  type ResetPasswordFormValues,
} from "@/src/lib/validations/auth";
import { toast } from "sonner";
import { authService } from "@/src/lib/api/authService";

const ForgotPasswordPage = () => {
  const router = useRouter();
  const [passwordReset, setPasswordReset] = useState(false);
  const [mailStatus, setMailStatus] = useState(false);
  const [resetToken, setResetToken] = useState({ uid: "", token: "" });

  const {
    register: registerEmail,
    handleSubmit: handleSubmitEmail,
    formState: { errors: emailErrors, isSubmitting: isEmailSubmitting },
    watch,
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const {
    register: registerPassword,
    handleSubmit: handleSubmitPassword,
    formState: { errors: passwordErrors, isSubmitting: isPasswordSubmitting },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      new_password1: "",
      new_password2: "",
    },
  });

  const email = watch("email");

  const onSubmitEmail = async (data: ForgotPasswordFormValues) => {
    try {
      const response = await authService.requestPasswordReset(data);

      setPasswordReset(true);

      if (response && response.detail) {
        toast.success(response.detail);
      } else {
        toast.success(`Password reset email sent to ${data.email}`);
      }
    } catch (error: any) {
      console.error("Password reset error:", error);

      const errorMessage =
        error.response?.data?.detail ||
        error.response?.data?.non_field_errors?.[0] ||
        error.response?.data?.email?.[0] ||
        "Failed to send password reset email. Please try again.";

      toast.error(errorMessage);
    }
  };

  const onSubmitPassword = async (data: ResetPasswordFormValues) => {
    try {
      if (!resetToken.uid || !resetToken.token) {
        toast.error("Invalid reset token. Please try again.");
        return;
      }

      const response = await authService.resetPassword(
        data,
        resetToken.uid,
        resetToken.token
      );

      if (response && response.detail) {
        toast.success(response.detail);
      } else {
        toast.success("Password has been reset successfully");
      }

      router.push("/login");
    } catch (error: any) {
      console.error("Password reset error:", error);

      const errorMessage =
        error.response?.data?.detail ||
        error.response?.data?.non_field_errors?.[0] ||
        error.response?.data?.new_password1?.[0] ||
        error.response?.data?.new_password2?.[0] ||
        "Failed to reset password. Please try again.";

      toast.error(errorMessage);
    }
  };

  const handleResetTokenReceived = (uid: string, token: string) => {
    setResetToken({ uid, token });
    setMailStatus(true);
  };

  return (
    <div
      className="bg-white min-h-screen w-full items-center flex justify-center"
      style={{ fontFamily: "var(--dm-sans)" }}
    >
      <div className="flex flex-col justify-center items-center min-w-[200px] w-full max-w-md px-4">
        <h1 className="text-black font-semibold text-2xl md:text-4xl w-full text-center mb-2">
          {passwordReset
            ? mailStatus
              ? "Set new password"
              : "Password reset"
            : "Forgot password?"}
        </h1>
        <h2 className="text-[#000000B2] font-semibold text-sm md:text-base mb-8 text-center">
          {passwordReset
            ? mailStatus
              ? "Set your new password"
              : `We have sent a code to ${email}`
            : "No worries, we'll send you reset instructions."}
        </h2>

        {!mailStatus ? (
          <form
            onSubmit={handleSubmitEmail(onSubmitEmail)}
            className="w-full space-y-6"
          >
            <div className="space-y-2">
              <Label
                htmlFor="email"
                className="text-sm md:text-base text-[#000000B2] font-semibold"
              >
                Enter your email
              </Label>
              <Input
                id="email"
                type="email"
                className={`bg-[#F5F5F5] py-5 ${
                  emailErrors.email ? "border-red-500" : ""
                }`}
                {...registerEmail("email")}
                disabled={passwordReset}
              />
              {emailErrors.email && (
                <p className="text-red-500 text-xs mt-1">
                  {emailErrors.email.message}
                </p>
              )}
            </div>

            {!passwordReset && (
              <Button
                type="submit"
                className="w-full py-6 text-base bg-primary text-white"
                disabled={isEmailSubmitting}
              >
                {isEmailSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  "Continue"
                )}
              </Button>
            )}

            {/* For testing purposes only - in a real app, this would come from the URL */}
            {passwordReset && (
              <Button
                type="button"
                onClick={() =>
                  handleResetTokenReceived(
                    "1",
                    "coo2z1-927914b1827e1f82f656023d383903f2"
                  )
                }
                className="w-full py-6 text-base bg-primary text-white"
              >
                Simulate Reset Link Click
              </Button>
            )}

            <Button
              type="button"
              onClick={() => router.back()}
              className="w-full py-6 text-base bg-transparent hover:bg-[#f5f5f5] flex items-center justify-center gap-2"
            >
              <Image src="/icons/back.svg" alt="Back" width={24} height={24} />
              <span className="text-[#00000099] font-medium text-sm md:text-base">
                Back to login
              </span>
            </Button>
          </form>
        ) : (
          <form
            onSubmit={handleSubmitPassword(onSubmitPassword)}
            className="w-full space-y-6"
          >
            <div className="space-y-2">
              <Label
                htmlFor="new_password1"
                className="text-sm md:text-base text-[#000000B2] font-semibold"
              >
                New Password
              </Label>
              <Input
                id="new_password1"
                type="password"
                className={`bg-[#F5F5F5] py-5 ${
                  passwordErrors.new_password1 ? "border-red-500" : ""
                }`}
                {...registerPassword("new_password1")}
              />
              {passwordErrors.new_password1 && (
                <p className="text-red-500 text-xs mt-1">
                  {passwordErrors.new_password1.message}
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
              <Input
                id="new_password2"
                type="password"
                className={`bg-[#F5F5F5] py-5 ${
                  passwordErrors.new_password2 ? "border-red-500" : ""
                }`}
                {...registerPassword("new_password2")}
              />
              {passwordErrors.new_password2 && (
                <p className="text-red-500 text-xs mt-1">
                  {passwordErrors.new_password2.message}
                </p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full py-6 text-base bg-primary text-white"
              disabled={isPasswordSubmitting}
            >
              {isPasswordSubmitting ? (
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
              <span className="text-[#00000099] font-medium text-sm md:text-base">
                Back to login
              </span>
            </Button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
