"use client";

import type React from "react";

import { useState } from "react";
import { Button } from "@/src/components/ui/button";
import { Label } from "@/src/components/ui/label";
import { toast } from "sonner";

interface DocumentUploadFormProps {
  onSubmit: (form16File: File | null, statementFile: File | null) => void;
  onBack: () => void;
  defaultForm16?: File | null;
  defaultStatement?: File | null;
}

export function DocumentUploadForm({
  onSubmit,
  onBack,
  defaultForm16 = null,
  defaultStatement = null,
}: DocumentUploadFormProps) {
  const [form16File, setForm16File] = useState<File | null>(defaultForm16);
  const [statementFile, setStatementFile] = useState<File | null>(
    defaultStatement
  );

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    setFile: (file: File | null) => void
  ) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form16File) {
      toast.error("Please upload Form 16");
      return;
    }
    if (!statementFile) {
      toast.error("Please upload Statement for Sale/purchase of securities");
      return;
    }
    onSubmit(form16File, statementFile);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-xl font-semibold mb-4">Documents to be uploaded</h2>

      <div className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="form16">
            1. Form 16 <span className="text-red-500">*</span>
          </Label>
          <div className="border-2 border-dashed rounded-md p-4 cursor-pointer hover:border-primary">
            <input
              id="form16"
              type="file"
              className="hidden"
              onChange={(e) => handleFileChange(e, setForm16File)}
              accept=".pdf,.doc,.docx,.csv,.xls,.xlsx"
            />
            <div
              className="flex flex-col items-center justify-center py-4"
              onClick={() => document.getElementById("form16")?.click()}
            >
              {form16File ? (
                <div className="text-center">
                  <p className="text-primary font-medium">{form16File.name}</p>
                  <p className="text-sm text-gray-500">
                    {(form16File.size / 1024).toFixed(2)} KB
                  </p>
                </div>
              ) : (
                <>
                  <svg
                    className="w-8 h-8 text-gray-400 mb-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    ></path>
                  </svg>
                  <p className="text-sm text-gray-500">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    PDF, Word, Excel, CSV (max. 10MB)
                  </p>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="statement">
            2. Statement for Sale/purchase of securities{" "}
            <span className="text-red-500">*</span>
          </Label>
          <div className="border-2 border-dashed rounded-md p-4 cursor-pointer hover:border-primary">
            <input
              id="statement"
              type="file"
              className="hidden"
              onChange={(e) => handleFileChange(e, setStatementFile)}
              accept=".pdf,.doc,.docx,.csv,.xls,.xlsx"
            />
            <div
              className="flex flex-col items-center justify-center py-4"
              onClick={() => document.getElementById("statement")?.click()}
            >
              {statementFile ? (
                <div className="text-center">
                  <p className="text-primary font-medium">
                    {statementFile.name}
                  </p>
                  <p className="text-sm text-gray-500">
                    {(statementFile.size / 1024).toFixed(2)} KB
                  </p>
                </div>
              ) : (
                <>
                  <svg
                    className="w-8 h-8 text-gray-400 mb-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    ></path>
                  </svg>
                  <p className="text-sm text-gray-500">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    PDF, Word, Excel, CSV (max. 10MB)
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-between">
        <Button type="button" variant="outline" onClick={onBack}>
          Back
        </Button>
        <Button type="submit">Next</Button>
      </div>
    </form>
  );
}
