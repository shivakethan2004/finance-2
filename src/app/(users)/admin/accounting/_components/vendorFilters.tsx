"use client";

import type React from "react";

import { useState } from "react";
import { Search, Filter, X } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/src/components/ui/dropdown-menu";

import { format } from "date-fns";

interface VendorFiltersProps {
  onFilterChange: (filters: {
    status?: string;
    search?: string;
    startDate?: string;
    endDate?: string;
  }) => void;
}

export function VendorFilters({ onFilterChange }: VendorFiltersProps) {
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string | undefined>();
//   const [dateRange, setDateRange] = useState<DateRange>({
//     from: undefined,
//     to: undefined,
//   });
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearch(value);

    // Apply search filter with debounce in a real implementation
    onFilterChange({
      status: selectedStatus,
      search: value,
    //   startDate: dateRange.from
    //     ? format(dateRange.from, "yyyy-MM-dd")
    //     : undefined,
    //   endDate: dateRange.to ? format(dateRange.to, "yyyy-MM-dd") : undefined,
    });
  };

  const handleStatusFilter = (status: string) => {
    const newStatus = status === selectedStatus ? undefined : status;
    setSelectedStatus(newStatus);

    // Update active filters
    updateActiveFilters("status", newStatus ? `Status: ${status}` : undefined);

    // Apply filters
    onFilterChange({
      status: newStatus,
      search,
    //   startDate: dateRange.from
    //     ? format(dateRange.from, "yyyy-MM-dd")
    //     : undefined,
    //   endDate: dateRange.to ? format(dateRange.to, "yyyy-MM-dd") : undefined,
    });

    setIsFilterOpen(false);
  };

//   const handleDateRangeChange = (range: DateRange) => {
//     setDateRange(range);

//     // Update active filters
//     if (range.from) {
//       updateActiveFilters(
//         "startDate",
//         `From: ${format(range.from, "MMM d, yyyy")}`
//       );
//     } else {
//       updateActiveFilters("startDate", undefined);
//     }

//     if (range.to) {
//       updateActiveFilters("endDate", `To: ${format(range.to, "MMM d, yyyy")}`);
//     } else {
//       updateActiveFilters("endDate", undefined);
//     }

//     // Apply filters
//     onFilterChange({
//       status: selectedStatus,
//       search,
//       startDate: range.from ? format(range.from, "yyyy-MM-dd") : undefined,
//       endDate: range.to ? format(range.to, "yyyy-MM-dd") : undefined,
//     });
//   };

  const updateActiveFilters = (key: string, value: string | undefined) => {
    setActiveFilters((prev) => {
      const filtered = prev.filter((filter) => !filter.startsWith(`${key}:`));
      if (value) {
        return [...filtered, `${key}:${value}`];
      }
      return filtered;
    });
  };

  const removeFilter = (filter: string) => {
    const [key] = filter.split(":");

    if (key === "status") {
      setSelectedStatus(undefined);
    } else if (key === "startDate") {
    //   setDateRange((prev) => ({ ...prev, from: undefined }));
    } else if (key === "endDate") {
    //   setDateRange((prev) => ({ ...prev, to: undefined }));
    }

    setActiveFilters((prev) => prev.filter((f) => f !== filter));

    // Apply updated filters
    onFilterChange({
      status: key === "status" ? undefined : selectedStatus,
      search,
    //   startDate:
    //     key === "startDate"
    //       ? undefined
    //       : dateRange.from
    //       ? format(dateRange.from, "yyyy-MM-dd")
    //       : undefined,
    //   endDate:
    //     key === "endDate"
    //       ? undefined
    //       : dateRange.to
    //       ? format(dateRange.to, "yyyy-MM-dd")
    //       : undefined,
    });
  };

  const clearAllFilters = () => {
    setSelectedStatus(undefined);
    // setDateRange({ from: undefined, to: undefined });
    setActiveFilters([]);

    onFilterChange({
      status: undefined,
      search,
      startDate: undefined,
      endDate: undefined,
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {/* Search Input */}
        <div className="relative flex-grow max-w-md">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search vendors..."
            value={search}
            onChange={handleSearchChange}
            className="pl-8"
          />
        </div>

        {/* Filter Dropdown */}
        <DropdownMenu open={isFilterOpen} onOpenChange={setIsFilterOpen}>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
            //   className={`flex items-center gap-1 ${
            //     selectedStatus || dateRange.from || dateRange.to
            //       ? "bg-blue-100 text-blue-600"
            //       : ""
            //   }`}
            >
              <Filter className="h-4 w-4 mr-1" />
              Filter
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80 p-4">
            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Status</h4>
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant={
                      selectedStatus === "pending" ? "default" : "outline"
                    }
                    size="sm"
                    onClick={() => handleStatusFilter("pending")}
                    className={selectedStatus === "pending" ? "" : ""}
                  >
                    Pending
                  </Button>
                  <Button
                    variant={
                      selectedStatus === "approved" ? "default" : "outline"
                    }
                    size="sm"
                    onClick={() => handleStatusFilter("approved")}
                  >
                    Approved
                  </Button>
                  <Button
                    variant={
                      selectedStatus === "rejected" ? "default" : "outline"
                    }
                    size="sm"
                    onClick={() => handleStatusFilter("rejected")}
                  >
                    Rejected
                  </Button>
                </div>
              </div>

              <DropdownMenuSeparator />

              <div>
                <h4 className="font-medium mb-2">Date Range</h4>
                {/* <DateRangePicker
                  onChange={handleDateRangeChange}
                  initialRange={dateRange}
                /> */}
              </div>

              <DropdownMenuSeparator />

              <div className="flex justify-between">
                <Button variant="outline" size="sm" onClick={clearAllFilters}>
                  Clear All
                </Button>
                <Button size="sm" onClick={() => setIsFilterOpen(false)}>
                  Apply Filters
                </Button>
              </div>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Active Filters */}
      {activeFilters.length > 0 && (
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-sm text-muted-foreground">Active filters:</span>
          {activeFilters.map((filter) => {
            const [key, ...valueParts] = filter.split(":");
            const value = valueParts.join(":");

            return (
              <div
                key={filter}
                className="flex items-center gap-1 bg-muted px-2 py-1 rounded-md text-sm"
              >
                <span>{value}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-4 w-4 p-0 hover:bg-transparent"
                  onClick={() => removeFilter(filter)}
                >
                  <X className="h-3 w-3" />
                </Button>
              </div>
            );
          })}
          {activeFilters.length > 1 && (
            <Button
              variant="ghost"
              size="sm"
              className="h-7 text-xs text-muted-foreground hover:text-foreground"
              onClick={clearAllFilters}
            >
              Clear all
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
