"use client";

import { Button } from "@/src/components/ui/button";
import { Checkbox } from "@/src/components/ui/checkbox";
import { invoiceService } from "@/src/lib/api/invoiceService";
import { Check, X, CloudDownload, Loader2 } from "lucide-react";
import { InvoiceStatusBadge } from "./statusBadge";

interface CellRendererProps {
  row: any;
  column: { key: string; header: string };
  onViewDetails: (invoice: any) => void;
  onApprove: (id: number) => void;
  onReject: (id: number) => void;
  onCheckboxChange: (id: number, checked: boolean) => void;
  isChecked: (id: number) => boolean;
  isAllChecked: boolean;
  onCheckAll: (checked: boolean) => void;
}

export function InvoiceTableCellRenderer({
  row,
  column,
  onViewDetails,
  onApprove,
  onReject,
  onCheckboxChange,
  isChecked,
  isAllChecked,
  onCheckAll,
}: CellRendererProps) {
  const invoiceId = row.originalData?.id;

  if (column.key === "checkbox") {
    if (row.isHeader) {
      return (
        <Checkbox
          checked={isAllChecked}
          onCheckedChange={onCheckAll}
          aria-label="Select all invoices"
        />
      );
    }

    return (
      <Checkbox
        checked={isChecked(invoiceId)}
        onCheckedChange={(checked) => onCheckboxChange(invoiceId, !!checked)}
        aria-label={`Select invoice ${invoiceId}`}
      />
    );
  }

  if (column.key === "id") {
    return `${row.id}.`;
  }

  if (column.key === "task") {
    return (
      <button
        onClick={() => onViewDetails(row.originalData)}
        className="text-primary hover:text-primary-dark hover:underline focus:outline-none"
      >
        {row[column.key]}
      </button>
    );
  }

  if (column.key === "startDate" || column.key === "endDate") {
    return row[column.key] ? invoiceService.formatDate(row[column.key]) : "-";
  }

  if (column.key === "status") {
    return <InvoiceStatusBadge status={row.status} />;
  }

  if (column.key === "action") {
    const isApproved = row.status === "Approved";
    const isRejected = row.status === "Rejected";
    const isProcessed = isApproved || isRejected;

    return (
      <div className="flex space-x-2 justify-center items-center">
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
      </div>
    );
  }

  return row[column.key];
}
