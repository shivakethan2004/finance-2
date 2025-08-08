"use client";

import type React from "react";
import { useOnboarding } from "./OnboardingContext";

const OnboardingShell = ({ children }: { children: React.ReactNode }) => {
  const { orgDetails, compliance, uploadDocs } = useOnboarding();

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex flex-col items-center justify-center py-10">
      <div className="w-full max-w-4xl mb-8">
        <div className="flex justify-between items-center px-4 md:px-0">
          <AnimatedStep
            active={orgDetails}
            completed={compliance || uploadDocs}
            number={1}
            label="Organization Details"
          />
          <StepConnector active={compliance || uploadDocs} />
          <AnimatedStep
            active={compliance}
            completed={uploadDocs}
            number={2}
            label="Compliance & Banking"
          />
          <StepConnector active={uploadDocs} />
          <AnimatedStep
            active={uploadDocs}
            completed={false}
            number={3}
            label="Upload Documents"
          />
        </div>
      </div>
      <div className="w-full max-w-4xl">{children}</div>
    </div>
  );
};

const StepConnector = ({ active }: { active: boolean }) => (
  <div className={`h-1 flex-1 mx-2 ${active ? "bg-primary" : "bg-gray-300"}`} />
);

const AnimatedStep = ({
  active,
  completed,
  number,
  label,
}: {
  active: boolean;
  completed: boolean;
  number: number;
  label: string;
}) => (
  <div className="flex flex-col items-center">
    <div
      className={`flex items-center justify-center w-10 h-10 rounded-full mb-2 ${
        active
          ? "bg-primary text-white"
          : completed
          ? "bg-green-500 text-white"
          : "bg-gray-300 text-gray-600"
      }`}
    >
      {completed ? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 13l4 4L19 7"
          />
        </svg>
      ) : (
        number
      )}
    </div>
    <span
      className={`text-sm font-medium tracking-wide ${
        active ? "text-primary" : completed ? "text-green-500" : "text-gray-500"
      } text-center`}
    >
      {label}
    </span>
    {/* {active && (
      <div className="w-2 h-2 bg-primary rounded-full mt-1 animate-pulse" />
    )} */}
  </div>
);

export default OnboardingShell;
