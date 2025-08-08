"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { ArrowLeft, Building2, Check, FileText } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";
import { IncorporationDetailsSkeleton } from "@/src/components/skeletons/incorporationDetailsSkeleton";

// Mock data for company incorporation details
const mockIncorporationData = {
  id: 1,
  companyName: "Acme Inc.",
  registrationType: "Private Limited Company",
  status: "In Progress",
  submissionDate: "2025-05-08",
  contactPerson: "Atul Sharma",
  email: "atul@example.com",
  phone: "9876543210",
  documents: [
    { name: "Identity Proof", status: "Verified" },
    { name: "Address Proof", status: "Verified" },
    { name: "Business Plan", status: "Under Review" },
  ],
};

export default function CompanyIncorporationDetailsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [incorporationData, setIncorporationData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchIncorporationData = async () => {
      try {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setIncorporationData(mockIncorporationData);
      } catch (err) {
        console.error("Error fetching incorporation data:", err);
        setError(
          "Failed to load your incorporation details. Please try again later."
        );
        toast.error("Failed to load incorporation details");
      } finally {
        setLoading(false);
      }
    };

    // Only fetch if incorporation is submitted
    fetchIncorporationData();
    // if (localStorage.getItem("incorporationSubmitted") === "true") {
    //   fetchIncorporationData();
    // } else {
    //   router.push("/admin");
    // }
  }, [router]);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center mb-6">
          <Button variant="ghost" size="sm" asChild className="mr-4">
            <Link href="/admin">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
          <h1 className="text-2xl font-bold">Company Incorporation Details</h1>
        </div>
        <IncorporationDetailsSkeleton />
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <div className="flex items-center mb-6">
          <Button variant="ghost" size="sm" asChild className="mr-4">
            <Link href="/admin">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
          <h1 className="text-2xl font-bold">Company Incorporation Details</h1>
        </div>
        <Card>
          <CardContent className="pt-6">
            <div className="text-red-500">{error}</div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!incorporationData) {
    return null;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center mb-6">
        <Button variant="ghost" size="sm" asChild className="mr-4">
          <Link href="/admin">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </Button>
        <h1 className="text-2xl font-bold">Company Incorporation Details</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-bold flex items-center">
            <Building2 className="h-5 w-5 mr-2 text-primary" />
            Your Company Incorporation Application
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="font-semibold text-primary mb-4">
              Application Details
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between border-b pb-2">
                <span className="text-sm text-gray-500">Company Name:</span>
                <span className="font-medium">
                  {incorporationData.companyName}
                </span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-sm text-gray-500">
                  Registration Type:
                </span>
                <span className="font-medium">
                  {incorporationData.registrationType}
                </span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-sm text-gray-500">Status:</span>
                <span className="font-medium text-amber-600">
                  {incorporationData.status}
                </span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-sm text-gray-500">Submission Date:</span>
                <span className="font-medium">
                  {incorporationData.submissionDate}
                </span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-sm text-gray-500">Contact Person:</span>
                <span className="font-medium">
                  {incorporationData.contactPerson}
                </span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-sm text-gray-500">Email:</span>
                <span className="font-medium">{incorporationData.email}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-sm text-gray-500">Phone:</span>
                <span className="font-medium">{incorporationData.phone}</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-primary mb-4">
              Uploaded Documents
            </h3>
            <div className="space-y-4">
              {incorporationData.documents.map((doc: any, index: number) => (
                <div
                  key={index}
                  className="flex items-center p-3 border rounded-md bg-gray-50"
                >
                  <FileText className="h-6 w-6 text-primary mr-3" />
                  <div>
                    <p className="font-medium">{doc.name}</p>
                    <p
                      className={`text-xs ${
                        doc.status === "Verified"
                          ? "text-green-600"
                          : "text-amber-600"
                      }`}
                    >
                      {doc.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-amber-50 p-4 rounded-md border border-amber-200">
            <p className="text-amber-700 flex items-center">
              <Check className="h-5 w-5 mr-2" />
              Your company incorporation application is being processed. Our
              team will contact you for any additional information needed. The
              typical processing time is 10-15 business days.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
