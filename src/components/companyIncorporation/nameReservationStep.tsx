"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Textarea } from "@/src/components/ui/textarea";
import { Button } from "@/src/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/src/components/ui/form";
import { CompanyIncorporationFormData } from "@/src/lib/api/incorporationService";

// Validation schema for the name reservation step
const nameReservationSchema = z.object({
  unique_name1: z
    .string()
    .min(3, "Company name must be at least 3 characters")
    .max(100, "Company name must not exceed 100 characters")
    .refine(
      (name) => /^[a-zA-Z0-9\s\-&]+$/.test(name),
      "Company name can only contain letters, numbers, spaces, hyphens, and ampersands"
    ),
  unique_name2: z
    .string()
    .min(3, "Company name must be at least 3 characters")
    .max(100, "Company name must not exceed 100 characters")
    .refine(
      (name) => /^[a-zA-Z0-9\s\-&]+$/.test(name),
      "Company name can only contain letters, numbers, spaces, hyphens, and ampersands"
    ),
  proposed_name: z.string().optional(),
  objects_of_company: z
    .string()
    .min(50, "Please provide a detailed description of at least 50 characters")
    .max(1000, "Description must not exceed 1000 characters"),
});

// Extract the inferred type from the schema
type NameReservationFormValues = z.infer<typeof nameReservationSchema>;

interface NameReservationStepProps {
  formData: CompanyIncorporationFormData;
  updateFormData: (data: Partial<CompanyIncorporationFormData>) => void;
  nextStep: () => void;
}

export const NameReservationStep = ({
  formData,
  updateFormData,
  nextStep,
}: NameReservationStepProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Initialize form with React Hook Form
  const form = useForm<NameReservationFormValues>({
    resolver: zodResolver(nameReservationSchema),
    defaultValues: {
      unique_name1: formData.unique_name1 || "",
      unique_name2: formData.unique_name2 || "",
      proposed_name: formData.proposed_name || "",
      objects_of_company: formData.objects_of_company || "",
    },
  });

  // Handle form submission
  const onSubmit = (values: NameReservationFormValues) => {
    setIsSubmitting(true);

    // Update the parent form data
    updateFormData({
      unique_name1: values.unique_name1,
      unique_name2: values.unique_name2,
      proposed_name: values.proposed_name,
      objects_of_company: values.objects_of_company,
    });

    setIsSubmitting(false);
    nextStep();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Filing of RUN (Reserve Unique Name)</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <p className="text-sm text-muted-foreground">
              Two Unique names in order of Preference
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="unique_name1"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Unique Name 1*</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="unique_name2"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Unique Name 2*</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="proposed_name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Significance of Proposed Name (if any)</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="objects_of_company"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Object of the Company describing main Business activities of
                    the Company*
                  </FormLabel>
                  <FormControl>
                    <Textarea {...field} rows={4} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end mt-6">
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Next"}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};
