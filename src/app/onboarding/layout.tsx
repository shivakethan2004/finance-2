import { OnboardingProvider } from "@/src/components/OnboardingContext";
import OnboardingShell from "@/src/components/OnboardingShell";
import type React from "react";


export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <OnboardingProvider>
      <OnboardingShell>{children}</OnboardingShell>
    </OnboardingProvider>
  );
}
