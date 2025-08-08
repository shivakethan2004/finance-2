"use client";

import type React from "react";

import { useRef, useState } from "react";
import { Button } from "@/src/components/ui/button";
import { Upload, Loader2 } from "lucide-react";
import { invoiceService } from "@/src/lib/api/invoiceService";

interface InvoiceUploadButtonProps {
  onUploadSuccess: () => void;
}

export function InvoiceUploadButton({
  onUploadSuccess,
}: InvoiceUploadButtonProps) {
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      alert("Please upload a PDF file");
      return;
    }

    setUploading(true);

    try {
      await invoiceService.uploadInvoice(file);
      onUploadSuccess();
    } catch (error) {
      // Error is handled in the service
    } finally {
      setUploading(false);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleUploadClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  return (
    <>
      {/* Hidden file input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileUpload}
        accept=".pdf"
        className="hidden"
      />

      {/* Upload PDF button */}
      <Button
        variant="outline"
        className="flex items-center gap-2"
        onClick={handleUploadClick}
        disabled={uploading}
      >
        {uploading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Uploading...</span>
          </>
        ) : (
          <>
            <Upload className="h-4 w-4" />
            <span>Upload Invoice</span>
          </>
        )}
      </Button>
    </>
  );
}
