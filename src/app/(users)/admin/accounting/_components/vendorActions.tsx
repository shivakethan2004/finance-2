"use client";

import { useState } from "react";
import { Check, Pencil, Trash, X } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { useRouter } from "next/navigation";
import { approveVendor, deleteVendor, rejectVendor } from "@/src/lib/api/vendorService";

interface VendorActionsProps {
  vendorId: number;
  status: string;
  onActionComplete: () => void;
}

export function VendorActions({
  vendorId,
  status,
  onActionComplete,
}: VendorActionsProps) {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleApprove = async () => {
    setIsLoading(true);
    try {
      const success = await approveVendor(vendorId);
      if (success) {
        onActionComplete();
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleReject = async () => {
    setIsLoading(true);
    try {
      const success = await rejectVendor(vendorId);
      if (success) {
        onActionComplete();
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this vendor?")) {
      return;
    }

    setIsLoading(true);
    try {
      const success = await deleteVendor(vendorId);
      if (success) {
        onActionComplete();
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = () => {
    router.push(`/accounting/edit-vendor/${vendorId}`);
  };

  const isPending = status.toLowerCase() === "pending";

  return (
    <div className="flex space-x-2">
      {isPending && (
        <>
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 bg-green-50 text-green-600 hover:bg-green-100 hover:text-green-700"
            onClick={handleApprove}
            disabled={isLoading}
          >
            <Check className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700"
            onClick={handleReject}
            disabled={isLoading}
          >
            <X className="h-4 w-4" />
          </Button>
        </>
      )}
      <Button
        variant="outline"
        size="icon"
        className="h-8 w-8"
        onClick={handleDelete}
        disabled={isLoading}
      >
        <Trash className="h-4 w-4" />
      </Button>
      <Button
        variant="outline"
        size="icon"
        className="h-8 w-8"
        onClick={handleEdit}
        disabled={isLoading}
      >
        <Pencil className="h-4 w-4" />
      </Button>
    </div>
  );
}
