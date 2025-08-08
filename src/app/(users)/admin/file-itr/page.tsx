"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  PersonalInfoFormValues,
  QuestionnaireFormValues,
} from "@/src/lib/validations/itr";
import { Stepper } from "@/src/components/itr/stepper";
import { PersonalInfoForm } from "@/src/components/itr/personalInfoForm";
import { DocumentUploadForm } from "@/src/components/itr/documentUploadForm";
import { QuestionnaireForm } from "@/src/components/itr/questionnaireForm";
import { itrService } from "@/src/lib/api/itrService";
import { Button } from "@/src/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Skeleton } from "@/src/components/ui/skeleton";

export default function FileITRPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);

  const [personalInfo, setPersonalInfo] =
    useState<PersonalInfoFormValues | null>(null);
  const [form16File, setForm16File] = useState<File | null>(null);
  const [statementFile, setStatementFile] = useState<File | null>(null);

  const steps = ["Personal Info", "Documents", "Questionnaire"];

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [router]);

  const handlePersonalInfoSubmit = (data: PersonalInfoFormValues) => {
    setPersonalInfo(data);
    setCurrentStep(2);
  };

  const handleDocumentUploadSubmit = (
    form16: File | null,
    statement: File | null
  ) => {
    setForm16File(form16);
    setStatementFile(statement);
    setCurrentStep(3);
  };

  const handleQuestionnaireSubmit = async (data: QuestionnaireFormValues) => {
    if (!personalInfo || !form16File || !statementFile) {
      toast.error("Missing required information");
      return;
    }

    setIsSubmitting(true);

    try {
      const formData = new FormData();

      Object.entries(personalInfo).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
          formData.append(key, value.toString());
        }
      });

      if (form16File) {
        formData.append("form_16", form16File);
      }

      if (statementFile) {
        formData.append("securities_statement", statementFile);
      }

      Object.entries(data).forEach(([key, value]) => {
        if (key !== "additional_info" || (key === "additional_info" && value)) {
          formData.append(key, value.toString());
        }
      });

      const questionnaireData = {
        ...data,
        income_from_house_property: data.income_from_house_property === "true",
        trade_in_securities: data.trade_in_securities === "true",
        holds_unlisted_or_foreign_shares:
          data.holds_unlisted_or_foreign_shares === "true",
        is_director: data.is_director === "true",
        income_from_business: data.income_from_business === "true",
        has_foreign_account: data.has_foreign_account === "true",
        stayed_in_india_180_days: data.stayed_in_india_180_days === "true",
      };

      const response = await itrService.fileITR(formData);

      // localStorage.setItem("itrSubmitted", "true");
      // localStorage.setItem("itrId", response.id.toString());

      toast.success("ITR filing submitted successfully!");

      router.push("/admin");
    } catch (error) {
      console.error("Error submitting ITR:", error);
      toast.error("Failed to submit ITR. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="flex items-center mb-6">
          <Skeleton className="h-10 w-24 mr-4" />
          <Skeleton className="h-8 w-64" />
        </div>

        <Skeleton className="h-12 w-full mb-6" />

        <div className="bg-white rounded-lg p-6 shadow-sm">
          <Skeleton className="h-6 w-1/4 mb-6" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="space-y-2">
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-10 w-full" />
              </div>
            ))}
          </div>
          <div className="flex justify-end mt-6">
            <Skeleton className="h-10 w-24" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center mb-6">
        <Button variant="ghost" size="sm" asChild className="mr-4">
          <Link href="/admin">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </Button>
        <h1 className="text-2xl font-bold">File Income Tax Return</h1>
      </div>

      {/* Stepper */}
      <Stepper currentStep={currentStep} steps={steps} />

      <div className="bg-white rounded-lg p-6 shadow-sm">
        {/* Step 1: Personal Information */}
        {currentStep === 1 && (
          <PersonalInfoForm
            onSubmit={handlePersonalInfoSubmit}
            defaultValues={personalInfo || undefined}
          />
        )}

        {/* Step 2: Document Upload */}
        {currentStep === 2 && (
          <DocumentUploadForm
            onSubmit={handleDocumentUploadSubmit}
            onBack={handleBack}
            defaultForm16={form16File}
            defaultStatement={statementFile}
          />
        )}

        {/* Step 3: Questionnaire */}
        {currentStep === 3 && (
          <QuestionnaireForm
            onSubmit={handleQuestionnaireSubmit}
            onBack={handleBack}
            isSubmitting={isSubmitting}
          />
        )}
      </div>
    </div>
  );
}
