"use client";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/src/components/ui/button";
import { ArrowRight, Mail } from "lucide-react";

export default function VerifyEmailPage() {
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "your email";
  const router = useRouter();

  const handleBack = () => {
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-lg space-y-8 text-center">
        <div className="flex justify-center">
          <div className="bg-primary/10 p-5 rounded-full shadow-md">
            <Mail className="h-10 w-10 text-primary" />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-gray-900">Check your inbox</h1>
        <p className="text-gray-600 text-base leading-relaxed">
          We've sent a verification link to{" "}
          <span className="font-medium text-primary underline">{email}</span>.
          <br />
          Please check your inbox and click the link to verify your account.
        </p>

        <div className="space-y-3">
          <p className="text-sm text-gray-500">
            Didn’t receive the email? Check your spam folder or
            <br />
            <Link
              href="/signUp"
              className="text-primary underline tracking-wide"
            >
              try again with a different email
            </Link>
            .
          </p>
        </div>

        <Button className="w-1/2" onClick={handleBack}>
          Back to login{" "}
          <span>
            <ArrowRight className="h-4 w-4" />
          </span>
        </Button>
      </div>
    </div>
  );
}
