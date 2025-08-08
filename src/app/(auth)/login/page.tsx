"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Checkbox } from "@/src/components/ui/checkbox";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useAuthStore } from "@/src/lib/store/authStore";
import { LoginFormValues, loginSchema } from "@/src/lib/validations/auth";
import { authService } from "@/src/lib/api/authService";
import GoogleButton from "@/src/components/googleButton";

const LoginPage = () => {
  const router = useRouter();
  const [isChecked, setIsChecked] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { setAuthenticated, setLoading, setError, setUser } = useAuthStore();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const onSubmit = async (data: LoginFormValues) => {
    try {
      setLoading(true);
      setError(null);

      const response = await authService.login(data);

      setAuthenticated(true);

      if (response) {
        setUser(response);
      }

      if (response && response.message) {
        toast.success(response.message);
      } else {
        toast.success("Login successful");
      }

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
    } catch (error: any) {
      console.error("Login error:", error);

      const errorMessage =
        error.response?.data?.message ||
        error.response?.data?.non_field_errors?.[0] ||
        "Failed to login. Please check your credentials.";

      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="bg-white min-h-screen w-full flex items-center justify-center"
      style={{ fontFamily: "var(--dm-sans)" }}
    >
      <div className="w-full max-w-sm px-4 md:px-0 flex flex-col">
        <h1 className="text-2xl md:text-4xl font-semibold text-center scale-in-center">
          Welcome back!
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 mt-6">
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
              htmlFor="password"
              className="text-sm md:text-base text-[#000000B2] font-semibold"
            >
              Password
            </Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                className={`bg-[#F5F5F5] py-5 pr-10 ${
                  errors.password ? "border-red-500" : ""
                }`}
                {...register("password")}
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
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">
                {errors.password.message}
              </p>
            )}
            <div className="flex items-center justify-end">
              <Link
                href="/forgot-password"
                className="text-xs text-[#000000CC] font-semibold hover:underline"
              >
                Forgot Password
              </Link>
            </div>
          </div>

          <Button
            type="submit"
            className="w-full py-6 text-base"
            disabled={isSubmitting}
            style={{
              fontFamily: "var(--dm-sans)",
            }}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Logging in...
              </>
            ) : (
              "Log In"
            )}
          </Button>
        </form>

        {/* <GoogleButton text="Sign in with Google" className="mt-4" /> */}

        <div className="text-center mt-5">
          <span className="text-sm md:text-base text-[#00000099]">
            Don't have an account?{" "}
            <Link href="/signUp" className="text-[#1F756E] hover:underline">
              Sign up
            </Link>
          </span>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
