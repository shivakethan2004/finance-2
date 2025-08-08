"use client";

import { z } from "zod";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getVendorById, updateVendor } from "@/src/lib/api/vendorService";
import { FormSkeleton } from "@/src/components/skeletons/formSkeleton";
import { EntityForm } from "@/src/components/entityForm";

const vendorSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  pan_number: z.string().min(10, {
    message: "PAN Number must be at least 10 characters.",
  }),
  gst_number: z.string().optional(),
  gst_rate: z.string().optional(),
  nature_of_service: z.string().min(2, {
    message: "Nature of service must be at least 2 characters.",
  }),
  tds_section: z.string().min(2, {
    message: "TDS section must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  phone: z.string().min(10, {
    message: "Phone number must be at least 10 characters.",
  }),
  contact_person: z.string().min(2, {
    message: "Contact person must be at least 2 characters.",
  }),
  bank_name: z.string().min(2, {
    message: "Bank name must be at least 2 characters.",
  }),
  account_number: z.string().min(5, {
    message: "Account number must be at least 5 characters.",
  }),
  ifsc_code: z.string().min(11, {
    message: "IFSC code must be at least 11 characters.",
  }),
  address: z.string().min(5, {
    message: "Address must be at least 5 characters.",
  }),
});

export default function EditVendorPage({ params }: { params: { id: string } }) {
  const [loading, setLoading] = useState(true);
  const [vendor, setVendor] = useState<any>(null);
  const router = useRouter();
  const vendorId = Number.parseInt(params.id);

  useEffect(() => {
    async function loadVendor() {
      setLoading(true);
      try {
        const vendorData = await getVendorById(vendorId);
        if (vendorData) {
          // Convert gst_rate to string for form
          setVendor({
            ...vendorData,
            gst_rate:
              vendorData.gst_rate !== undefined
                ? String(vendorData.gst_rate)
                : "",
          });
        } else {
          // Vendor not found, redirect to accounting page
          router.push("/accounting");
        }
      } finally {
        setLoading(false);
      }
    }

    loadVendor();
  }, [vendorId, router]);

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

    const result = await updateVendor(vendorId, formattedValues);

    if (result) {
      router.push("/accounting");
    }
  };

  if (loading) {
    return <FormSkeleton fields={14} />;
  }

  return (
    <EntityForm
      title="Edit vendor"
      description="Update vendor information in your accounting system."
      schema={vendorSchema}
      defaultValues={vendor}
      fields={fields}
      onSubmit={handleSubmit}
      submitButtonText="Save changes"
      isEditing={true}
    />
  );
}
