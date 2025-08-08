"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type * as z from "zod";
import { PageHeader } from "./layout/pageHeader";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/src/components/ui/form";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { ArrowLeft } from "lucide-react";

export function EntityForm({
  title,
  description,
  schema,
  defaultValues,
  fields,
  onSubmit,
  submitButtonText = "Save",
  isEditing = false,
}: {
  title: string;
  description?: string;
  schema: z.ZodObject<any>;
  defaultValues: any;
  fields: {
    name: string;
    label: string;
    placeholder?: string;
    description?: string;
    type?: string;
    required?: boolean;
  }[];
  onSubmit: (values: any) => void | Promise<void>;
  submitButtonText?: string;
  isEditing?: boolean;
}) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues,
  });

  async function handleSubmit(values: z.infer<typeof schema>) {
    setIsSubmitting(true);
    try {
      await onSubmit(values);
      router.back();
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader title={title} description={description} />
      <div className="flex justify-between items-center">
        <Button
          variant="outline"
          onClick={() => {
            router.back();
          }}
          className="gap-2"
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </Button>{" "}
        <Button
          onClick={form.handleSubmit(handleSubmit)}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Saving..." : submitButtonText}
        </Button>
      </div>

      <Separator />

      <Form {...form}>
        <form className="space-y-8">
          <div className="grid gap-6 md:grid-cols-2">
            {fields.map((field) => (
              <FormField
                key={field.name}
                control={form.control}
                name={field.name}
                render={({ field: formField }) => (
                  <FormItem>
                    <FormLabel>
                      {field.label}
                      <span className="text-red-500">
                        {field.required && "*"}
                      </span>
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder={field.placeholder}
                        type={field.type || "text"}
                        {...formField}
                        className={
                          form.formState.errors[field.name]
                            ? "border-red-500 focus-visible:ring-red-500"
                            : ""
                        }
                      />
                    </FormControl>
                    {field.description && (
                      <FormDescription>{field.description}</FormDescription>
                    )}
                    <FormMessage className="text-xs text-red-500 font-semibold" />
                  </FormItem>
                )}
              />
            ))}
          </div>
        </form>
      </Form>
    </div>
  );
}
