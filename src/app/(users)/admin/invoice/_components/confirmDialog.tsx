"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/src/components/ui/dialog";
import { Button } from "@/src/components/ui/button";
import { Loader2, CheckCircle, XCircle, Trash2 } from "lucide-react";

interface InvoiceConfirmDialogProps {
  isOpen: boolean;
  action: string;
  invoiceId: number | null;
  status: string;
  loading: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function InvoiceConfirmDialog({
  isOpen,
  action,
  invoiceId,
  status,
  loading,
  onConfirm,
  onCancel,
}: InvoiceConfirmDialogProps) {
  const isApprove = action === "approve";
  const isDelete = action === "delete";

  return (
    <Dialog open={isOpen} onOpenChange={onCancel}>
      <DialogContent className="sm:max-w-md p-6 border-0 shadow-lg rounded-xl">
        <DialogHeader className="space-y-3 mb-4">
          <div className="flex items-center">
            {isDelete ? (
              <Trash2 className="h-6 w-6 text-red-600 mr-2" />
            ) : isApprove ? (
              <CheckCircle className="h-6 w-6 text-green-500 mr-2" />
            ) : (
              <XCircle className="h-6 w-6 text-red-500 mr-2" />
            )}
            <DialogTitle className="text-xl font-semibold">
              {isDelete
                ? "Delete Invoice"
                : isApprove
                ? "Approve Invoice"
                : "Reject Invoice"}
            </DialogTitle>
          </div>

          <DialogDescription className="text-gray-600">
            Are you sure you want to {action} invoice ?
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="flex-row justify-end">
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            disabled={loading}
            className="w-full sm:w-auto border-gray-300 hover:bg-gray-50"
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className={`w-full sm:w-auto flex items-center justify-center ${
              isApprove
                ? "bg-green-600 hover:bg-green-700"
                : "bg-red-600 hover:bg-red-700"
            }`}
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                {isDelete
                  ? "Deleting..."
                  : isApprove
                  ? "Approving..."
                  : "Rejecting..."}
              </>
            ) : (
              <>
                {isDelete ? (
                  <Trash2 className="h-4 w-4 mr-2" />
                ) : isApprove ? (
                  <CheckCircle className="h-4 w-4 mr-2" />
                ) : (
                  <XCircle className="h-4 w-4 mr-2" />
                )}
                {isDelete ? "Delete" : isApprove ? "Approve" : "Reject"}
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
