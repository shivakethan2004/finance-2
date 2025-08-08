"use client";

import React from "react";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";

interface FileUploadProps {
  label: string;
  name: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  accept?: string;
}

export function FileUpload({
  label,
  name,
  onChange,
  accept = ".pdf,.jpg,.jpeg,.png",
}: FileUploadProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={name}>{label}</Label>
      <Input
        id={name}
        type="file"
        name={name}
        onChange={onChange}
        className="cursor-pointer"
        accept={accept}
      />
      <p className="text-xs text-gray-500">
        Accepted file types: PDF, JPG, PNG 
      </p>
    </div>
  );
}
