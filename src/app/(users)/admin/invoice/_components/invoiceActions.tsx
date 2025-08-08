"use client";

import { Button } from "@/src/components/ui/button";
import { Task } from "@/src/lib/api/invoiceService";
import { Check, X, CloudDownload } from "lucide-react";

interface InvoiceActionsProps {
  row: Task;
  onApprove: (invoiceId: number) => void;
  onReject: (invoiceId: number) => void;
}

export function InvoiceActions({
  row,
  onApprove,
  onReject,
}: InvoiceActionsProps) {
  // Determine if invoice is processed (approved or rejected)
  const isApproved = row.status === "Approved";
  const isRejected = row.status === "Rejected";
  const isProcessed = isApproved || isRejected;
  const invoiceId = row.originalData?.id;

  return (
    <div className="flex space-x-2 justify-center items-center">
      {/* Only show approve button if not processed */}
      {!isProcessed && (
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8 bg-[#1F756E33] text-primary hover:bg-[#1f756e60] hover:text-green-700"
          title="Approve"
          onClick={() => invoiceId && onApprove(invoiceId)}
        >
          <Check className="h-4 w-4" />
        </Button>
      )}

      {/* Only show reject button if not processed */}
      {!isProcessed && (
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8 bg-red-100 text-red-600 hover:bg-red-200 hover:text-red-700"
          title="Reject"
          onClick={() => invoiceId && onReject(invoiceId)}
        >
          <X className="h-4 w-4" />
        </Button>
      )}

      {/* Always show download button */}
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8 text-gray-600 hover:bg-gray-200 hover:text-gray-700"
        title="Download"
        onClick={() => {
          if (row.originalData?.pdf) {
            window.open(row.originalData.pdf, "_blank");
          }
        }}
      >
        <CloudDownload className="h-4 w-4" />
      </Button>
    </div>
  );
}
