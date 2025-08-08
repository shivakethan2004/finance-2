"use client";
import { useState, useRef } from "react";
import type React from "react";

import { useRouter } from "next/navigation";
import { useOnboarding } from "@/src/components/OnboardingContext";
import { Button } from "@/src/components/ui/button";
import { Label } from "@/src/components/ui/label";
import { Upload, X, FileText, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { authService } from "@/src/lib/api/authService";
import Cookies from "js-cookie";
import { useAuthStore } from "@/src/lib/store/authStore";

export default function UploadDocsPage() {
  const router = useRouter();
  const { setSteps, companyData } = useOnboarding();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { setUser } = useAuthStore();

  const [panCardFile, setPanCardFile] = useState<File | null>(null);
  const [gstCertificateFile, setGstCertificateFile] = useState<File | null>(
    null
  );

  const panCardInputRef = useRef<HTMLInputElement>(null);
  const gstCertificateInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    setFile: (file: File | null) => void
  ) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleRemoveFile = (
    setFile: (file: File | null) => void,
    inputRef: React.RefObject<HTMLInputElement>
  ) => {
    setFile(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const handleBack = () => {
    setSteps({ orgDetails: true, compliance: true, uploadDocs: false });
    router.push("/onboarding/compliance");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!panCardFile) {
      toast.error("PAN card is required");
      return;
    }

    try {
      setIsSubmitting(true);

      const formData = new FormData();

      Object.entries(companyData).forEach(([key, value]) => {
        if (value) formData.append(key, value as string);
      });

      if (panCardFile) formData.append("pan_card_photo", panCardFile);
      if (gstCertificateFile)
        formData.append("gst_certificate", gstCertificateFile);

      const response = await authService.createCompany(formData);

      toast.success("Company created successfully!");
      router.push("/admin/dashboard");
    } catch (error: any) {
      console.error("Error creating company:", error);

      const errorMessage =
        error.response?.data?.detail ||
        error.response?.data?.message ||
        "Failed to create company. Please try again.";

      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm">
      <h1 className="text-2xl md:text-3xl font-bold mb-6">Upload documents</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-6">
          <div className="space-y-2">
            <Label
              htmlFor="pan_card"
              className="text-[#000000B2] font-semibold"
            >
              PAN card*
            </Label>
            <div className="relative">
              <input
                id="pan_card"
                type="file"
                ref={panCardInputRef}
                className="hidden"
                onChange={(e) => handleFileChange(e, setPanCardFile)}
                accept=".jpg,.jpeg,.png,.pdf"
              />

              {panCardFile ? (
                <div className="flex items-center justify-between bg-[#F5F5F5] p-4 rounded-md">
                  <div className="flex items-center">
                    <FileText className="h-5 w-5 text-primary mr-2" />
                    <span className="text-sm truncate max-w-[200px]">
                      {panCardFile.name}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleRemoveFile(setPanCardFile, panCardInputRef)
                    }
                    className="text-gray-500 hover:text-red-500"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              ) : (
                <div
                  className="border-2 border-dashed border-gray-300 rounded-md p-6 flex flex-col items-center justify-center cursor-pointer hover:border-primary"
                  onClick={() => panCardInputRef.current?.click()}
                >
                  <Upload className="h-8 w-8 text-gray-400 mb-2" />
                  <p className="text-sm text-gray-500">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    PNG, JPG or PDF (max. 5MB)
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="gst_certificate"
              className="text-[#000000B2] font-semibold"
            >
              GST Certificate
            </Label>
            <div className="relative">
              <input
                id="gst_certificate"
                type="file"
                ref={gstCertificateInputRef}
                className="hidden"
                onChange={(e) => handleFileChange(e, setGstCertificateFile)}
                accept=".jpg,.jpeg,.png,.pdf"
              />

              {gstCertificateFile ? (
                <div className="flex items-center justify-between bg-[#F5F5F5] p-4 rounded-md">
                  <div className="flex items-center">
                    <FileText className="h-5 w-5 text-primary mr-2" />
                    <span className="text-sm truncate max-w-[200px]">
                      {gstCertificateFile.name}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleRemoveFile(
                        setGstCertificateFile,
                        gstCertificateInputRef
                      )
                    }
                    className="text-gray-500 hover:text-red-500"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              ) : (
                <div
                  className="border-2 border-dashed border-gray-300 rounded-md p-6 flex flex-col items-center justify-center cursor-pointer hover:border-primary"
                  onClick={() => gstCertificateInputRef.current?.click()}
                >
                  <Upload className="h-8 w-8 text-gray-400 mb-2" />
                  <p className="text-sm text-gray-500">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    PNG, JPG or PDF (max. 5MB)
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex justify-between">
          <Button
            type="button"
            variant="outline"
            className="text-[#00000099] bg-[#F5F5F5] py-6 px-10 text-base"
            onClick={handleBack}
            disabled={isSubmitting}
          >
            Back
          </Button>
          <Button
            type="submit"
            className="bg-primary text-white py-6 px-10 text-base"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Submitting...
              </>
            ) : (
              "Submit"
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
