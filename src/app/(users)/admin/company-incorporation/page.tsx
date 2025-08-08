"use client";

import { useState, useEffect } from "react";
import { Button } from "@/src/components/ui/button";
import { Card } from "@/src/components/ui/card";
import { ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Skeleton } from "@/src/components/ui/skeleton";
import { Stepper } from "@/src/components/itr/stepper";
import {
  CompanyIncorporationFormData,
  companyIncorporationService,
  Director,
  FileData,
} from "@/src/lib/api/incorporationService";
import { NameReservationStep } from "@/src/components/companyIncorporation/nameReservationStep";
import { DirectorInformationStep } from "@/src/components/companyIncorporation/directorInformationStep";
import { DocumentUploadsStep } from "@/src/components/companyIncorporation/documentUploadsStep";

// Initial empty director template
const emptyDirector: Director = {
  name: "",
  pan: "",
  identification_number: "",
  director_dsc: false,
  place_of_birth: "",
  indian_citizenship: true,
  indian_resident: true,
  occupation: "",
  occupation_type: "",
  educational_qualification: "",
  designation: "",
  government_id: "",
  email_id: "",
  phone_number: "",
  split_percentage: 0,
  authorized_capital_no_of_share: 0,
  authorized_capital_value_per_share: 0,
  subscribed_capital_no_of_share: 0,
  subscribed_capital_value_per_share: 0,
  allocation_of_shares: 0,
  allocation_of_shares_percentage: 0,
};

export default function CompanyIncorporationPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  const [formData, setFormData] = useState<CompanyIncorporationFormData>({
    unique_name1: "",
    unique_name2: "",
    proposed_name: "",
    objects_of_company: "",
    address_of_registered_office: "",
    email_of_proposed_co: "",
    phone_of_proposed_co: "",
    directors: [{ ...emptyDirector }, { ...emptyDirector }],
    authorized_capital: 0,
    total_amount_in: 0,
    allocation_of_share_capital: "",
    total_amount_allocation: 0,
  });

  // File state for document uploads
  const [files, setFiles] = useState<FileData>({});

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // Update form data with new values
  const updateFormData = (data: Partial<CompanyIncorporationFormData>) => {
    setFormData((prevData) => ({ ...prevData, ...data }));
  };

  const handleFileChange = (
    directorIndex: number,
    fieldName: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFiles({
      ...files,
      [`director_${directorIndex}_${fieldName}`]: file,
    });
  };

  const nextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
      window.scrollTo(0, 0);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      window.scrollTo(0, 0);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);

    try {
      // Create FormData object for API submission
      const formDataToSend = new FormData();

      // Add basic company information
      Object.keys(formData).forEach((key) => {
        if (key !== "directors") {
          formDataToSend.append(
            key,
            formData[key as keyof typeof formData]?.toString() || ""
          );
        }
      });

      // Add director information
      formData.directors.forEach((director, index) => {
        Object.keys(director).forEach((key) => {
          formDataToSend.append(
            `directors[${index}][${key}]`,
            director[key as keyof Director]?.toString() || ""
          );
        });
      });

      // Add file uploads
      Object.keys(files).forEach((key) => {
        formDataToSend.append(key, files[key]);
      });

      // Call API service
      const response = await companyIncorporationService.submitIncorporation(
        formDataToSend
      );

      toast.success("Company incorporation request submitted successfully!");
      router.push("/admin");
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error("Failed to submit request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center mb-6">
          <Skeleton className="h-10 w-24 mr-4" />
          <Skeleton className="h-8 w-64" />
        </div>

        <Skeleton className="h-12 w-full mb-6" />

        <Card>
          <Skeleton className="h-6 w-1/3 m-6" />
          <div className="p-6 space-y-4">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-4/6" />
          </div>
        </Card>
      </div>
    );
  }

  // Render form steps
  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <NameReservationStep
            formData={formData}
            updateFormData={updateFormData}
            nextStep={nextStep}
          />
        );

      case 2:
        return (
          <DirectorInformationStep
            formData={formData}
            updateFormData={updateFormData}
            prevStep={prevStep}
            nextStep={nextStep}
          />
        );

      case 3:
        return (
          <DocumentUploadsStep
            formData={formData}
            handleFileChange={handleFileChange}
            prevStep={prevStep}
            handleSubmit={handleSubmit}
            isSubmitting={isSubmitting}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center mb-6">
        <Button variant="ghost" size="sm" asChild className="mr-4">
          <Link href="/admin">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </Button>
        <h1 className="text-2xl font-bold">Company Incorporation</h1>
      </div>

      <p className="text-sm text-gray-600 mb-6">
        Register your company hassle-free in just a few steps.
      </p>

      <Stepper
        currentStep={currentStep}
        steps={[
          "Name Reservation",
          "Incorporation",
          "Attachments and Additional Documents",
        ]}
      />

      {renderStepContent()}
    </div>
  );
}
