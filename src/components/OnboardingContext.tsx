"use client";

import type React from "react";
import { createContext, useContext, useState } from "react";

type OnboardingSteps = {
  orgDetails: boolean;
  compliance: boolean;
  uploadDocs: boolean;
};

type OnboardingContextType = {
  orgDetails: boolean;
  compliance: boolean;
  uploadDocs: boolean;
  setSteps: (steps: Partial<OnboardingSteps>) => void;
  companyData: any;
  setCompanyData: (data: any) => void;
};

const OnboardingContext = createContext<OnboardingContextType | undefined>(
  undefined
);

export function OnboardingProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [steps, setSteps] = useState<OnboardingSteps>({
    orgDetails: true,
    compliance: false,
    uploadDocs: false,
  });

  const [companyData, setCompanyData] = useState<any>({});

  const updateSteps = (newSteps: Partial<OnboardingSteps>) => {
    setSteps((prev) => ({ ...prev, ...newSteps }));
  };

  return (
    <OnboardingContext.Provider
      value={{
        ...steps,
        setSteps: updateSteps,
        companyData,
        setCompanyData,
      }}
    >
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  const context = useContext(OnboardingContext);
  if (context === undefined) {
    throw new Error("useOnboarding must be used within an OnboardingProvider");
  }
  return context;
}
