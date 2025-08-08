"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle } from "lucide-react";

export default function EmailVerificationSuccess() {
  const router = useRouter();
  const [animate, setAnimate] = useState(false);
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    setAnimate(true);

    // Countdown timer
    const countInterval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(countInterval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Redirect to login after 5 seconds
    const redirectTimer = setTimeout(() => {
      router.push("/login");
    }, 5000);

    return () => {
      clearTimeout(redirectTimer);
      clearInterval(countInterval);
    };
  }, [router]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Confetti elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-confetti"
            style={{
              left: `${Math.random() * 100}%`,
              top: `-5%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${3 + Math.random() * 3}s`,
              width: `${5 + Math.random() * 10}px`,
              height: `${5 + Math.random() * 10}px`,
              backgroundColor: [
                "#FF5E5B",
                "#39A0ED",
                "#FFEC5C",
                "#4CD964",
                "#FF9500",
              ][Math.floor(Math.random() * 5)],
              borderRadius: Math.random() > 0.5 ? "50%" : "0",
              transform: `rotate(${Math.random() * 360}deg)`,
            }}
          />
        ))}
      </div>

      {/* Success message (no card) */}
      <div
        className={`text-center transform transition-all duration-700 ${
          animate ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="bg-primary/10 p-5 rounded-full relative z-10">
              <CheckCircle className="h-16 w-16 text-primary" />
            </div>
          </div>
        </div>

        <h1 className="text-3xl font-bold mb-4 text-center bg-gradient-to-r from-primary to-indigo-600 bg-clip-text text-transparent">
          Email Verified Successfully!
        </h1>

        <p className="text-gray-700 text-lg max-w-md mb-2">
          Your email has been verified successfully.
        </p>

        <p className="text-gray-600 text-lg">
          You will be redirected to the login page in{" "}
          <span className="font-semibold text-primary">{countdown}</span>{" "}
          seconds.
        </p>
      </div>

      {/* Style definitions for animations */}
      <style jsx global>{`
        @keyframes confetti {
          0% {
            transform: translateY(0) rotate(0);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }
        .animate-confetti {
          animation: confetti 5s ease-in-out forwards;
        }
      `}</style>
    </div>
  );
}
