"use client";

import { useState } from "react";
import { Button } from "@/src/components/ui/button";
import { Filter, ListFilter, X } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/src/components/ui/dropdown-menu";

interface StatusFilterProps {
  selectedStatus: string | null;
  onStatusChange: (status: string) => void;
}

export function StatusFilter({
  selectedStatus,
  onStatusChange,
}: StatusFilterProps) {
  const [filterOpen, setFilterOpen] = useState(false);

  const handleStatusFilter = (status: string) => {
    onStatusChange(status === selectedStatus ? "" : status);
    setFilterOpen(false);
  };

  const getFilterLabel = () => {
    if (!selectedStatus) return "Status";
    return selectedStatus.charAt(0).toUpperCase() + selectedStatus.slice(1);
  };

  return (
    <DropdownMenu open={filterOpen} onOpenChange={setFilterOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className={`flex items-center justify-between border-gray-200 hover:bg-transparent`}
        >
          <div className="flex items-center">
            {!selectedStatus && <ListFilter className="h-4 w-4 mr-2" />}
            <span>{getFilterLabel()}</span>
          </div>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40">
        <DropdownMenuItem
          onClick={() => handleStatusFilter("pending")}
          className={
            selectedStatus === "pending" ? "bg-blue-50 text-blue-600" : ""
          }
        >
          Pending
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => handleStatusFilter("approved")}
          className={
            selectedStatus === "approved" ? "bg-blue-50 text-blue-600" : ""
          }
        >
          Approved
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => handleStatusFilter("rejected")}
          className={
            selectedStatus === "rejected" ? "bg-blue-50 text-blue-600" : ""
          }
        >
          Rejected
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
