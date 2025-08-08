"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Checkbox } from "@/src/components/ui/checkbox";
import { Eye, EyeOff, Loader2, User, Building2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  signupSchema,
  registrationTypeSchema,
  type SignupFormValues,
  type RegistrationTypeValues,
} from "@/src/lib/validations/auth";
import { authService } from "@/src/lib/api/authService";
import { useAuthStore } from "@/src/lib/store/authStore";
import { toast } from "sonner";
import { Card, CardContent } from "@/src/components/ui/card";
import GoogleButton from "@/src/components/googleButton";

const SignUpPage = () => {
  const router = useRouter();
  const [isChecked, setIsChecked] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [step, setStep] = useState(1);
  const [userData, setUserData] = useState<SignupFormValues | null>(null);
  const [isTypeLoading, setIsTypeLoading] = useState<
    "individual" | "organization" | null
  >(null);
  const { setLoading, setError } = useAuthStore();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      username: "",
      email: "",
      password1: "",
      password2: "",
      termsAccepted: false,
    },
  });

  const {
    handleSubmit: handleSubmitType,
    formState: { isSubmitting: isTypeSubmitting },
  } = useForm<RegistrationTypeValues>({
    resolver: zodResolver(registrationTypeSchema),
    defaultValues: {
      registration_type: undefined,
    },
  });

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  const onSubmitStep1 = async (data: SignupFormValues) => {
    setUserData(data);
    setStep(2);
  };

  const onSubmitStep2 = async (
    registrationType: "individual" | "organization"
  ) => {
    if (!userData) return;

    setIsTypeLoading(registrationType);

    try {
      setLoading(true);
      setError(null);

      const response = await authService.register({
        ...userData,
        registration_type: registrationType,
      });

      if (response && response.detail) {
        toast.success(response.detail);
      } else {
        toast.success("Registration successful! Please verify your email.");
      }

      router.push("/verify-email?email=" + encodeURIComponent(userData.email));
    } catch (error: any) {
      console.error("Registration error:", error);

      const errorMessage =
        error.response?.data?.detail ||
        error.response?.data?.non_field_errors?.[0] ||
        error.response?.data?.email?.[0] ||
        error.response?.data?.username?.[0] ||
        "Failed to register. Please try again.";

      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
      setIsTypeLoading(null);
    }
  };

  return (
    <div
      className="bg-white min-h-screen w-full flex items-center justify-center"
      style={{ fontFamily: "var(--dm-sans)" }}
    >
      <div className="w-full max-w-sm px-4 md:px-0 flex flex-col">
        <h1 className="text-2xl md:text-4xl font-semibold text-center scale-in-center">
          Create an account
        </h1>

        {step === 1 ? (
          <form
            onSubmit={handleSubmit(onSubmitStep1)}
            className="space-y-6 mt-6"
          >
            <div className="space-y-2">
              <Label
                htmlFor="username"
                className="text-sm md:text-base text-[#000000B2] font-semibold"
              >
                Username
              </Label>
              <Input
                id="username"
                type="text"
                className={`bg-[#F5F5F5] py-5 ${
                  errors.username ? "border-red-500" : ""
                }`}
                {...register("username")}
              />
              {errors.username && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.username.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="email"
                className="text-sm md:text-base text-[#000000B2] font-semibold"
              >
                Email
              </Label>
              <Input
                id="email"
                type="email"
                className={`bg-[#F5F5F5] py-5 ${
                  errors.email ? "border-red-500" : ""
                }`}
                {...register("email")}
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="password1"
                className="text-sm md:text-base text-[#000000B2] font-semibold"
              >
                Password
              </Label>
              <div className="relative">
                <Input
                  id="password1"
                  type={showPassword ? "text" : "password"}
                  className={`bg-[#F5F5F5] py-5 pr-10 ${
                    errors.password1 ? "border-red-500" : ""
                  }`}
                  {...register("password1")}
                />
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password1 && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.password1.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="password2"
                className="text-sm md:text-base text-[#000000B2] font-semibold"
              >
                Confirm Password
              </Label>
              <div className="relative">
                <Input
                  id="password2"
                  type={showConfirmPassword ? "text" : "password"}
                  className={`bg-[#F5F5F5] py-5 pr-10 ${
                    errors.password2 ? "border-red-500" : ""
                  }`}
                  {...register("password2")}
                />
                <button
                  type="button"
                  onClick={toggleConfirmPasswordVisibility}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff size={16} />
                  ) : (
                    <Eye size={16} />
                  )}
                </button>
              </div>
              {errors.password2 && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.password2.message}
                </p>
              )}
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="remember"
                checked={isChecked}
                onCheckedChange={(checked) => setIsChecked(checked === true)}
              />
              <Label
                htmlFor="remember"
                className="text-xs text-[#000000CC] font-semibold"
              >
                Accept all{" "}
                <span className="underline text-blue-500 tracking-wide">
                  <Link href="/terms-and-conditions">Terms and Conditions</Link>
                </span>
              </Label>
            </div>

            <Button
              type="submit"
              className="w-full py-6 text-base"
              disabled={isSubmitting || !isChecked}
              style={{
                fontFamily: "var(--dm-sans)",
              }}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                "Continue"
              )}
            </Button>

            {/* <GoogleButton text="Sign up with Google" /> */}

            <div className="text-center">
              <span className="text-sm md:text-base text-[#00000099]">
                Already have an account?{" "}
                <Link href="/login" className="text-[#1F756E] hover:underline">
                  Log in
                </Link>
              </span>
            </div>
          </form>
        ) : (
          <div className="space-y-6 mt-6">
            <h2 className="text-lg font-medium text-center">
              Do you want to continue as:
            </h2>

            <div className="grid grid-cols-2 gap-4">
              <Card
                className={`cursor-pointer hover:border-primary transition-colors ${
                  isTypeLoading === "individual"
                    ? "border-primary bg-primary/5"
                    : ""
                }`}
                onClick={() => !isTypeLoading && onSubmitStep2("individual")}
              >
                <CardContent className="flex flex-col items-center justify-center p-6">
                  {isTypeLoading === "individual" ? (
                    <Loader2 className="h-12 w-12 text-primary mb-2 animate-spin" />
                  ) : (
                    <User className="h-12 w-12 text-primary mb-2" />
                  )}
                  <h3 className="font-medium">Individual User</h3>
                </CardContent>
              </Card>

              <Card
                className={`cursor-pointer hover:border-primary transition-colors ${
                  isTypeLoading === "organization"
                    ? "border-primary bg-primary/5"
                    : ""
                }`}
                onClick={() => !isTypeLoading && onSubmitStep2("organization")}
              >
                <CardContent className="flex flex-col items-center justify-center p-6">
                  {isTypeLoading === "organization" ? (
                    <Loader2 className="h-12 w-12 text-primary mb-2 animate-spin" />
                  ) : (
                    <Building2 className="h-12 w-12 text-primary mb-2" />
                  )}
                  <h3 className="font-medium">Company User</h3>
                </CardContent>
              </Card>
            </div>

            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={() => setStep(1)}
              disabled={isTypeLoading !== null}
            >
              Back
            </Button>

            <div className="text-center">
              <span className="text-sm md:text-base text-[#00000099]">
                Already have an account?{" "}
                <Link href="/login" className="text-[#1F756E] hover:underline">
                  Log in
                </Link>
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SignUpPage;
