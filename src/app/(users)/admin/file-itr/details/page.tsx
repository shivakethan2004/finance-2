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
import { FileText, Check, X, ArrowLeft, Download } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";
import {
  ITRFullResponse,
  ITRResponse,
  itrService,
} from "@/src/lib/api/itrService";
import { ITRDetailsSkeleton } from "@/src/components/skeletons/itrDetailsSkeleton";

const DetailRow = ({
  label,
  value,
}: {
  label: string;
  value?: string | number;
}) => (
  <div className="flex justify-between py-3 border-b">
    <span className="text-sm text-muted-foreground">{label}:</span>
    <span className="font-medium text-right">{value ? value : "-"}</span>
  </div>
);

const QuestionRow = ({
  question,
  answer,
}: {
  question: string;
  answer: boolean;
}) => (
  <div className="flex items-center justify-between py-3 border-b">
    <span className="text-sm">{question}</span>
    <span
      className={`font-medium ${answer ? "text-green-600" : "text-red-600"}`}
    >
      {answer ? "Yes" : "No"}
    </span>
  </div>
);

const DocumentCard = ({ name, url }: { name: string; url: string }) => {
  // Extract filename from URL
  const filename = name.split("/").pop() || "document.pdf";

  return (
    <div className="flex items-center p-4 border rounded-lg hover:bg-accent transition-colors">
      <FileText className="h-5 w-5 text-primary mr-3" />
      <div className="flex-1 truncate">
        <p className="font-medium truncate" title={filename}>
          {filename}
        </p>
      </div>
      {/* <Button variant="ghost" size="sm" className="text-primary" asChild>
        <a href={url} target="_blank" rel="noopener noreferrer">
          <Download className="h-4 w-4 mr-2" />
          View
        </a>
      </Button> */}
    </div>
  );
};

export default function ITRDetailsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [itrData, setItrData] = useState<ITRFullResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchITRData = async () => {
      try {
        const data = await itrService.getITRData();
        // console.log(data)
        setItrData(data);
      } catch (err) {
        console.error("Error fetching ITR data:", err);
        setError("Failed to load ITR details. Please try again.");
        toast.error("Failed to load ITR details");
      } finally {
        setLoading(false);
      }
    };

    if (!itrData) {
      fetchITRData();
    } else {
      router.push("/admin");
    }
  }, [router]);

  const PageHeader = () => (
    <div className="mb-8">
      <div className="flex items-center">
        <Button variant="outline" size="sm" asChild className="mr-4">
          <Link href="/admin">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Link>
        </Button>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="space-y-6">
        <PageHeader />
        <ITRDetailsSkeleton />
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <PageHeader />
        <Card>
          <CardContent className="p-6 text-destructive">{error}</CardContent>
        </Card>
      </div>
    );
  }

  if (!itrData) return null;

  const itrFullData = itrData?.data;

  return (
    <div className="space-y-6">
      <PageHeader />

      <Card className="overflow-hidden">
        <CardHeader className="bg-muted/50 border-b">
          <CardTitle className="flex items-center text-xl">
            <FileText className="h-5 w-5 mr-2 text-primary" />
            ITR Filing Details
          </CardTitle>
        </CardHeader>

        <CardContent className="p-0">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6">
            {/* Personal Information */}
            <div>
              <h3 className="font-semibold text-lg mb-4 text-primary">
                Personal Information
              </h3>
              <div className="space-y-2">
                <DetailRow label="Full Name" value={itrFullData.name} />
                <DetailRow label="PAN Number" value={itrFullData.pan_number} />
                <DetailRow label="Email" value={itrFullData.email} />
                <DetailRow
                  label="Contact Number"
                  value={itrFullData.contact_number}
                />
                <DetailRow
                  label="Address"
                  value={itrFullData.current_address}
                />
              </div>
            </div>

            {/* Bank Details */}
            <div>
              <h3 className="font-semibold text-lg mb-4 text-primary">
                Bank Details
              </h3>
              <div className="space-y-2">
                <DetailRow
                  label="Bank Name"
                  value={itrFullData.bank_name || ""}
                />
                <DetailRow
                  label="Account Type"
                  value={itrFullData.account_type || ""}
                />
                <DetailRow
                  label="IFSC Code"
                  value={itrFullData.ifsc_code || ""}
                />
                <DetailRow
                  label="Account Number"
                  value={itrFullData.account_number || ""}
                />
              </div>
            </div>
          </div>

          {/* Questionnaire */}
          <div className="px-6 pb-6">
            <h3 className="font-semibold text-lg mb-4 text-primary">
              Questionnaire Responses
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
              <QuestionRow
                question="Income from House property"
                answer={itrFullData.income_from_house_property}
              />
              <QuestionRow
                question="Trade in Securities"
                answer={itrFullData.trade_in_securities}
              />
              <QuestionRow
                question="Holds Unlisted/Foreign Shares"
                answer={itrFullData.holds_unlisted_or_foreign_shares}
              />
              <QuestionRow
                question="Is Director"
                answer={itrFullData.is_director}
              />
              <QuestionRow
                question="Income from Business"
                answer={itrFullData.income_from_business}
              />
              <QuestionRow
                question="Has Foreign Account"
                answer={itrFullData.has_foreign_account}
              />
              <QuestionRow
                question="Stayed in India > 180 days"
                answer={itrFullData.stayed_in_india_180_days}
              />
            </div>
          </div>

          {/* Documents */}
          <div className="bg-muted/50 px-6 py-6 border-t">
            <h3 className="font-semibold text-lg mb-4 text-primary">
              Uploaded Documents
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {itrFullData.form_16 && (
                <DocumentCard
                  name={itrFullData.form_16}
                  url={itrFullData.form_16}
                />
              )}
              {itrFullData.securities_statement && (
                <DocumentCard
                  name={itrFullData.securities_statement}
                  url={itrFullData.securities_statement}
                />
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
