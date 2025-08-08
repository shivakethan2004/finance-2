"use client";

import { z } from "zod";
import { useRouter } from "next/navigation";
import { EntityForm } from "@/src/components/entityForm";
import { addVendor } from "@/src/lib/api/vendorService";

const vendorSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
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
  nature_of_service: z.string().min(2, {
    message: "Nature of service must be at least 2 characters.",
  }),
  tds_section: z.string().min(2, {
    message: "TDS section must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  phone: z
    .string()
    .length(10, { message: "Phone number must contain 10 digits" })
    .regex(/^\d{10}$/, { message: "Phone number must contain only digits" }),
  contact_person: z.string().min(2, {
    message: "Contact person must be at least 2 characters.",
  }),
  bank_name: z.string().min(2, {
    message: "Bank name must be at least 2 characters.",
  }),
  account_number: z
    .string()
    .trim()
    .regex(/^[0-9]{9,18}$/, { message: "Invalid account number" }),
  ifsc_code: z
    .string()
    .trim()
    .regex(/^[A-Z]{4}0[A-Z0-9]{6}$/, { message: "Invalid IFSC code" }),
  address: z.string().min(5, {
    message: "Address must be at least 5 characters.",
  }),
});

export default function AddVendorPage() {
  const router = useRouter();

  const defaultValues = {
    name: "",
    pan_number: "",
    gst_number: "",
    gst_rate: "",
    nature_of_service: "",
    tds_section: "",
    email: "",
    phone: "",
    contact_person: "",
    bank_name: "",
    account_number: "",
    ifsc_code: "",
    address: "",
  };

  const fields = [
    {
      name: "name",
      label: "Name",
      placeholder: "Enter vendor name",
      required: true,
    },
    {
      name: "pan_number",
      label: "Pan Number",
      placeholder: "Enter PAN number",
      required: true,
    },
    {
      name: "gst_number",
      label: "GST",
      placeholder: "Enter GST number",
    },
    {
      name: "gst_rate",
      label: "GST rate",
      placeholder: "Enter GST rate",
    },
    {
      name: "nature_of_service",
      label: "Nature of Service",
      placeholder: "Enter nature of service",
      required: true,
    },
    {
      name: "tds_section",
      label: "TDS section",
      placeholder: "Enter TDS section",
      required: true,
    },
    {
      name: "email",
      label: "Email",
      placeholder: "Enter email address",
      type: "email",
      required: true,
    },
    {
      name: "phone",
      label: "Phone Number",
      placeholder: "Enter phone number",
      required: true,
    },
    {
      name: "contact_person",
      label: "Contact Person",
      placeholder: "Enter contact person name",
      required: true,
    },
    {
      name: "bank_name",
      label: "Bank name",
      placeholder: "Enter bank name",
      required: true,
    },
    {
      name: "account_number",
      label: "Account number",
      placeholder: "Enter account number",
      required: true,
    },
    {
      name: "ifsc_code",
      label: "IFSC Code",
      placeholder: "Enter IFSC code",
      required: true,
    },
    {
      name: "address",
      label: "Address",
      placeholder: "Enter address",
      required: true,
    },
  ];

  const handleSubmit = async (values: z.infer<typeof vendorSchema>) => {
    // Convert gst_rate to number if provided
    const formattedValues = {
      ...values,
      gst_rate: values.gst_rate
        ? Number.parseFloat(values.gst_rate)
        : undefined,
    };

    const result = await addVendor(formattedValues);

    if (result) {
      router.push("/admin/accounting");
    }
  };

  return (
    <EntityForm
      title="Add vendor"
      description="Create a new vendor in your accounting system."
      schema={vendorSchema}
      defaultValues={defaultValues}
      fields={fields}
      onSubmit={handleSubmit}
      submitButtonText="Confirm"
    />
  );
}
