"use client";

import { useState } from "react";
import { Button } from "@/src/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { Loader2 } from "lucide-react";
import { CompanyIncorporationFormData } from "@/src/lib/api/incorporationService";
import { FileUpload } from "./fileUpload";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/src/components/ui/form";

// List of required document types for each director
const REQUIRED_DOCUMENTS = [
  { key: "pan_card", label: "PAN Card" },
  { key: "aadhar_card", label: "Aadhar Card" },
  { key: "proof_of_identity", label: "Proof of Identity" },
  { key: "proof_of_address", label: "Proof of Address" },
  { key: "passport_size_photograph", label: "Passport Size Photograph" },
  { key: "proof_of_ownership", label: "Proof of Ownership" },
  { key: "proof_of_utility", label: "Proof of Utility" },
  { key: "signed_noc", label: "Signed NOC" },
];

// Helper function to create document schema for each director
const createDirectorDocumentSchema = (directorIndex: number) => {
  const schema: Record<string, z.ZodType<any>> = {};

  REQUIRED_DOCUMENTS.forEach((doc) => {
    const fieldName = `director_${directorIndex}_${doc.key}`;
    schema[fieldName] = z
      .instanceof(File)
      .refine(
        (file) =>
          ["application/pdf", "image/jpeg", "image/png"].includes(file.type),
        `${doc.label} must be a PDF, JPG, or PNG file`
      )
      .refine(
        (file) => file.size <= 5 * 1024 * 1024,
        `${doc.label} must be less than 5MB`
      );
  });

  return schema;
};

interface DocumentUploadsStepProps {
  formData: CompanyIncorporationFormData;
  handleFileChange: (
    directorIndex: number,
    fieldName: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => void;
  prevStep: () => void;
  handleSubmit: () => Promise<void>;
  isSubmitting: boolean;
}

export function DocumentUploadsStep({
  formData,
  handleFileChange,
  prevStep,
  handleSubmit,
  isSubmitting,
}: DocumentUploadsStepProps) {
  const [uploadedFiles, setUploadedFiles] = useState<Record<string, File>>({});
  const [submissionAttempted, setSubmissionAttempted] = useState(false);

  // Create dynamic schema based on the number of directors
  const createDocumentSchema = () => {
    const schema: Record<string, z.ZodType<any>> = {};

    formData.directors.forEach((_, index) => {
      const directorSchema = createDirectorDocumentSchema(index);
      Object.assign(schema, directorSchema);
    });

    return z.object(schema);
  };

  const form = useForm<any>({
    resolver: zodResolver(createDocumentSchema()),
    defaultValues: {},
    mode: "onChange",
  });

  const onFileChange = (
    directorIndex: number,
    fieldName: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const docKey = `director_${directorIndex}_${fieldName}`;

    // Update the uploadedFiles state
    setUploadedFiles((prev) => ({
      ...prev,
      [docKey]: file,
    }));

    // Update the form values
    form.setValue(docKey, file, { shouldValidate: true });

    // Call the parent's handleFileChange
    handleFileChange(directorIndex, fieldName, e);
  };

  const onSubmit = async (data: any) => {
    await handleSubmit();
  };

  const handleFormSubmit = () => {
    setSubmissionAttempted(true);
    form.handleSubmit(onSubmit)();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Document Uploads</CardTitle>
      </CardHeader>
      <CardContent className="space-y-8">
        <Form {...form}>
          <form>
            {formData.directors.map((director, index) => (
              <div
                key={index}
                className="space-y-6 pb-8 border-b border-gray-200"
              >
                <h3 className="text-lg font-semibold">
                  Documents for {director.name || `Director ${index + 1}`}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {REQUIRED_DOCUMENTS.map((doc, docIndex) => (
                    <FormField
                      key={docIndex}
                      control={form.control}
                      name={`director_${index}_${doc.key}`}
                      render={({ field: { onChange, value, ...field } }) => (
                        <FormItem>
                          <FormLabel>{doc.label}*</FormLabel>
                          <FormControl>
                            <FileUpload
                              label={doc.label}
                              onChange={(e) => onFileChange(index, doc.key, e)}
                              name={`director_${index}_${doc.key}`}
                              accept=".pdf,.jpg,.jpeg,.png"
                            />
                          </FormControl>
                          <div className="text-xs text-gray-500">
                            {uploadedFiles[`director_${index}_${doc.key}`]
                              ?.name || "No file selected"}
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  ))}
                </div>

                <div className="mt-2">
                  <p className="text-xs text-gray-500 italic">
                    * All documents are mandatory and must be in PDF, JPG, or
                    PNG format (max 5MB)
                  </p>
                </div>
              </div>
            ))}
          </form>
        </Form>

        <div className="flex justify-between mt-6">
          <Button variant="outline" onClick={prevStep}>
            Previous
          </Button>
          <Button onClick={handleFormSubmit} disabled={isSubmitting}>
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
      </CardContent>
    </Card>
  );
}
