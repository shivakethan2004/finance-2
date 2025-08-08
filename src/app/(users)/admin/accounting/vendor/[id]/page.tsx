"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/src/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/src/components/ui/card";
import {
  Pencil,
  ArrowLeft,
  Building,
  Mail,
  Phone,
  User,
  MapPin,
  CreditCard,
  Percent,
  Briefcase,
  FileText,
  Hash,
  Code,
  Landmark,
} from "lucide-react";
import { Skeleton } from "@/src/components/ui/skeleton";
import { getVendorById, Vendor } from "@/src/lib/api/vendorService";
import { PageHeader } from "@/src/components/layout/pageHeader";
import { VendorStatusBadge } from "../../_components/vendorStatusBadge";
import { Avatar, AvatarFallback } from "@/src/components/ui/avatar";
import { Separator } from "@/src/components/ui/separator";

export default function VendorDetailsPage({
  params,
}: {
  params: { id: string };
}) {
  const [loading, setLoading] = useState(true);
  const [vendor, setVendor] = useState<Vendor | null>(null);
  const router = useRouter();
  const vendorId = Number.parseInt(params.id);

  useEffect(() => {
    async function loadVendor() {
      setLoading(true);
      try {
        const vendorData = await getVendorById(vendorId);
        setVendor(vendorData);

        if (!vendorData) {
          router.push("/admin/accounting");
        }
      } finally {
        setLoading(false);
      }
    }

    loadVendor();
  }, [vendorId, router]);

  const handleEdit = () => {
    router.push(`/admin/accounting/edit-vendor/${vendorId}`);
  };

  const handleBack = () => {
    router.push("/admin/accounting");
  };

  if (loading) {
    return (
      <div className="space-y-8">
        {/* Header skeleton */}
        <div className="flex flex-col space-y-4">
          <div className="flex items-center space-x-3">
            <Skeleton className="h-10 w-10 rounded-full" />
            <Skeleton className="h-8 w-64" />
          </div>
          <div className="flex justify-between items-center">
            <Skeleton className="h-10 w-24" />
            <Skeleton className="h-10 w-32" />
          </div>
        </div>

        <Separator />

        {/* Main content skeleton */}
        <div>
          <div className="grid grid-cols-12 gap-6">
            {/* Left column - Basic Info */}
            <div className="col-span-12 lg:col-span-4">
              <Card className="h-full">
                <CardHeader className="pb-2">
                  <Skeleton className="h-6 w-40 mb-2" />
                  <Skeleton className="h-4 w-64" />
                </CardHeader>
                <CardContent className="space-y-6">
                  {Array(5)
                    .fill(0)
                    .map((_, i) => (
                      <div key={i} className="flex items-start space-x-4">
                        <Skeleton className="h-5 w-5 mt-1" />
                        <div className="space-y-2 flex-1">
                          <Skeleton className="h-4 w-24" />
                          <Skeleton className="h-5 w-full" />
                        </div>
                      </div>
                    ))}
                </CardContent>
              </Card>
            </div>

            {/* Right column - Financial & Bank Info */}
            <div className="col-span-12 lg:col-span-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
                {/* Financial Info Card */}
                <Card>
                  <CardHeader className="pb-2">
                    <Skeleton className="h-6 w-48 mb-2" />
                    <Skeleton className="h-4 w-56" />
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {Array(5)
                      .fill(0)
                      .map((_, i) => (
                        <div key={i} className="flex items-start space-x-4">
                          <Skeleton className="h-5 w-5 mt-1" />
                          <div className="space-y-2 flex-1">
                            <Skeleton className="h-4 w-32" />
                            <Skeleton className="h-5 w-full" />
                          </div>
                        </div>
                      ))}
                  </CardContent>
                </Card>

                {/* Bank Details Card */}
                <Card>
                  <CardHeader className="pb-2">
                    <Skeleton className="h-6 w-32 mb-2" />
                    <Skeleton className="h-4 w-52" />
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {Array(3)
                      .fill(0)
                      .map((_, i) => (
                        <div key={i} className="flex items-start space-x-4">
                          <Skeleton className="h-5 w-5 mt-1" />
                          <div className="space-y-2 flex-1">
                            <Skeleton className="h-4 w-28" />
                            <Skeleton className="h-5 w-full" />
                          </div>
                        </div>
                      ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!vendor) {
    return null;
  }

  return (
    <div className="space-y-8">
      {/* Header with vendor avatar and actions */}
      <PageHeader title={vendor.name} />
      <div className="flex flex-col space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center space-x-3">
            <Button variant="outline" onClick={handleBack} className="gap-2">
              <ArrowLeft className="h-4 w-4" /> Back
            </Button>
            <Button onClick={handleEdit} className="gap-2">
              <Pencil className="h-4 w-4" /> Edit Vendor
            </Button>
          </div>
        </div>
      </div>

      <Separator />

      {/* Main content */}
      <div>
        <div className="grid grid-cols-12 gap-6">
          {/* Left column - Basic Info */}
          <div className="col-span-12 lg:col-span-4">
            <Card className="h-full shadow-sm hover:shadow transition-shadow duration-200 scale-in-center">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <Building className="h-5 w-5 text-primary" />
                  Basic Information
                </CardTitle>
                <CardDescription>
                  Contact and company details for {vendor.name}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-start space-x-4">
                  <Building className="h-5 w-5 mt-1 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      Company Name
                    </p>
                    <p className="text-base font-medium">{vendor.name}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Mail className="h-5 w-5 mt-1 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      Email
                    </p>
                    <p className="text-base font-medium">{vendor.email}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Phone className="h-5 w-5 mt-1 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      Phone
                    </p>
                    <p className="text-base font-medium">{vendor.phone}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <User className="h-5 w-5 mt-1 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      Contact Person
                    </p>
                    <p className="text-base font-medium">
                      {vendor.contact_person}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <MapPin className="h-5 w-5 mt-1 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      Address
                    </p>
                    <p className="text-base font-medium">{vendor.address}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right column - Financial & Bank Info */}
          <div className="col-span-12 lg:col-span-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
              {/* Financial Info Card */}
              <Card className="shadow-sm hover:shadow transition-shadow duration-200 scale-in-center">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <CreditCard className="h-5 w-5 text-primary" />
                    Financial Information
                  </CardTitle>
                  <CardDescription>Tax and financial details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <FileText className="h-5 w-5 mt-1 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        PAN Number
                      </p>
                      <p className="text-base font-medium font-mono">
                        {vendor.pan_number}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Hash className="h-5 w-5 mt-1 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        GST Number
                      </p>
                      <p className="text-base font-medium font-mono">
                        {vendor.gst_number || "-"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Percent className="h-5 w-5 mt-1 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        GST Rate
                      </p>
                      <p className="text-base font-medium">
                        {vendor.gst_rate ? `${vendor.gst_rate}%` : "-"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Briefcase className="h-5 w-5 mt-1 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        Nature of Service
                      </p>
                      <p className="text-base font-medium">
                        {vendor.nature_of_service}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Code className="h-5 w-5 mt-1 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        TDS Section
                      </p>
                      <p className="text-base font-medium">
                        {vendor.tds_section}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Bank Details Card */}
              <Card className="shadow-sm hover:shadow transition-shadow duration-200 scale-in-center">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <Landmark className="h-5 w-5 text-primary" />
                    Bank Details
                  </CardTitle>
                  <CardDescription>
                    Banking information for payments
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <Landmark className="h-5 w-5 mt-1 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        Bank Name
                      </p>
                      <p className="text-base font-medium">
                        {vendor.bank_name}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <CreditCard className="h-5 w-5 mt-1 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        Account Number
                      </p>
                      <p className="text-base font-medium font-mono">
                        {vendor.account_number}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Code className="h-5 w-5 mt-1 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        IFSC Code
                      </p>
                      <p className="text-base font-medium font-mono">
                        {vendor.ifsc_code}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
