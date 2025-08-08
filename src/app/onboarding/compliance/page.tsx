"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { useOnboarding } from "@/src/components/OnboardingContext";

const complianceSchema = z.object({
  pan_number: z
    .string()
    .trim()
    .min(1, { message: "PAN number is required" })
    .regex(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, { message: "Invalid PAN number" }),

  gst_number: z
    .string()
    .trim()
    .regex(/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/, {
      message: "Invalid GST number",
    })
    .optional()
    .or(z.literal("")),

  gst_rate: z
    .string()
    .trim()
    .regex(/^([0-9]{1,2}(\.[0-9]{1,2})?|100(\.0{1,2})?)$/, {
      message: "Invalid GST rate",
    })
    .optional()
    .or(z.literal("")),

  bank_name: z
    .string()
    .trim()
    .regex(/^[A-Za-z\s\.\&\-]{2,100}$/, { message: "Invalid bank name" })
    .optional()
    .or(z.literal("")),

  account_number: z
    .string()
    .trim()
    .regex(/^[0-9]{9,18}$/, { message: "Invalid account number" })
    .optional()
    .or(z.literal("")),

  ifsc_code: z
    .string()
    .trim()
    .regex(/^[A-Z]{4}0[A-Z0-9]{6}$/, { message: "Invalid IFSC code" })
    .optional()
    .or(z.literal("")),
});

type ComplianceFormValues = z.infer<typeof complianceSchema>;

export default function CompliancePage() {
  const router = useRouter();
  const { setSteps, setCompanyData, companyData } = useOnboarding();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ComplianceFormValues>({
    resolver: zodResolver(complianceSchema),
    defaultValues: {
      pan_number: companyData.pan_number || "",
      gst_number: companyData.gst_number || "",
      gst_rate: companyData.gst_rate || "",
      bank_name: companyData.bank_name || "",
      account_number: companyData.account_number || "",
      ifsc_code: companyData.ifsc_code || "",
    },
  });

  const onSubmit = (data: ComplianceFormValues) => {
    setCompanyData({ ...companyData, ...data });
    setSteps({ orgDetails: true, compliance: true, uploadDocs: true });
    router.push("/onboarding/uploadDocs");
  };

  const handleBack = () => {
    setSteps({ orgDetails: true, compliance: false, uploadDocs: false });
    router.push("/onboarding/organizationDetails");
  };

  return (
    <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm">
      <h1 className="text-2xl md:text-3xl font-bold mb-6">
        Compliance & Banking Information
      </h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2 md:col-span-2">
            <Label
              htmlFor="pan_number"
              className="text-[#000000B2] font-semibold"
            >
              PAN number<span className="text-red-500">*</span>
            </Label>
            <Input
              id="pan_number"
              className={`bg-[#F5F5F5] py-4 ${
                errors.pan_number ? "border-red-500" : ""
              }`}
              {...register("pan_number")}
            />
            {errors.pan_number && (
              <p className="text-red-500 text-xs">
                {errors.pan_number.message}
              </p>
            )}
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label
              htmlFor="gst_number"
              className="text-[#000000B2] font-semibold"
            >
              GSTIN
            </Label>
            <Input
              id="gst_number"
              className={`bg-[#F5F5F5] py-4 ${
                errors.gst_number ? "border-red-500" : ""
              }`}
              {...register("gst_number")}
            />
            {errors.gst_number && (
              <p className="text-red-500 text-xs">
                {errors.gst_number.message}
              </p>
            )}
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label
              htmlFor="gst_rate"
              className="text-[#000000B2] font-semibold"
            >
              GST Rate
            </Label>
            <Input
              id="gst_rate"
              className={`bg-[#F5F5F5] py-4 ${
                errors.gst_rate ? "border-red-500" : ""
              }`}
              {...register("gst_rate")}
            />
            {errors.gst_rate && (
              <p className="text-red-500 text-xs">{errors.gst_rate.message}</p>
            )}
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label
              htmlFor="bank_name"
              className="text-[#000000B2] font-semibold"
            >
              Bank name
            </Label>
            <Input
              id="bank_name"
              className={`bg-[#F5F5F5] py-4 ${
                errors.bank_name ? "border-red-500" : ""
              }`}
              {...register("bank_name")}
            />
            {errors.bank_name && (
              <p className="text-red-500 text-xs">{errors.bank_name.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="account_number"
              className="text-[#000000B2] font-semibold"
            >
              Account number
            </Label>
            <Input
              id="account_number"
              className={`bg-[#F5F5F5] py-4 ${
                errors.account_number ? "border-red-500" : ""
              }`}
              {...register("account_number")}
            />
            {errors.account_number && (
              <p className="text-red-500 text-xs">
                {errors.account_number.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="ifsc_code"
              className="text-[#000000B2] font-semibold"
            >
              IFSC Code
            </Label>
            <Input
              id="ifsc_code"
              className={`bg-[#F5F5F5] py-4 ${
                errors.ifsc_code ? "border-red-500" : ""
              }`}
              {...register("ifsc_code")}
            />
            {errors.ifsc_code && (
              <p className="text-red-500 text-xs">{errors.ifsc_code.message}</p>
            )}
          </div>
        </div>

        <div className="flex justify-between">
          <Button
            type="button"
            variant="outline"
            className="text-[#00000099] bg-[#F5F5F5] py-4 px-10 text-base"
            onClick={handleBack}
          >
            Back
          </Button>
          <Button
            type="submit"
            className="bg-primary text-white py-4 px-10 text-base"
            disabled={isSubmitting}
          >
            Next
          </Button>
        </div>
      </form>
    </div>
  );
}
