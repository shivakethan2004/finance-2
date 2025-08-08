import { Skeleton } from "@/src/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/src/components/ui/table";
import { cn } from "@/src/lib/utils";
import { useEffect, useState } from "react";

interface TableSkeletonProps {
  columns: number;
  rows: number;
  className?: string;
  /**
   * Show a shimmer effect (default: true)
   */
  shimmer?: boolean;
  /**
   * Use varying widths for columns to make it look more natural (default: true)
   */
  varyingWidths?: boolean;
  /**
   * Apply subtle alternate row background colors (default: true)
   */
  alternateRows?: boolean;
}

export function TableSkeleton({
  columns,
  rows,
  className,
  shimmer = true,
  varyingWidths = true,
  alternateRows = true,
}: TableSkeletonProps) {
  // Generate column widths between 60-100% for a more natural look
  const [columnWidths, setColumnWidths] = useState<string[]>([]);

  useEffect(() => {
    if (varyingWidths) {
      // Create varying widths for columns - first column often narrower
      const widths = Array.from({ length: columns }).map((_, i) => {
        // First column is often narrower (like an ID column)
        if (i === 0) return `${Math.floor(Math.random() * 20) + 40}%`;
        // Other columns get more varied widths
        return `${Math.floor(Math.random() * 40) + 60}%`;
      });
      setColumnWidths(widths);
    } else {
      setColumnWidths(Array(columns).fill("100%"));
    }
  }, [columns, varyingWidths]);

  // Use a class for shimmer effect that can be applied conditionally
  const shimmerClass = shimmer
    ? "animate-pulse bg-gradient-to-r from-transparent via-gray-200 to-transparent bg-[length:400%_100%] animate-shimmer"
    : "";

  return (
    <div className={cn("rounded-md border", className)}>
      <Table>
        <TableHeader>
          <TableRow className="bg-gray-50">
            {Array.from({ length: columns }).map((_, i) => (
              <TableHead key={i} className="py-3">
                <Skeleton
                  className={cn("h-5 w-full max-w-sm rounded-md", shimmerClass)}
                  style={{ width: columnWidths[i] || "100%" }}
                />
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {Array.from({ length: rows }).map((_, rowIndex) => (
            <TableRow
              key={rowIndex}
              className={
                alternateRows && rowIndex % 2 === 1 ? "bg-gray-50/30" : ""
              }
            >
              {Array.from({ length: columns }).map((_, colIndex) => (
                <TableCell key={colIndex} className="py-3">
                  <Skeleton
                    className={cn(
                      "h-4 rounded-md transition-all duration-300",
                      shimmerClass,
                      // Make some cells appear as shorter content
                      colIndex === 0 ? "w-12" : "w-full max-w-sm"
                    )}
                    style={{
                      width:
                        colIndex === 0
                          ? "12px"
                          : columnWidths[colIndex] || "100%",
                    }}
                  />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
