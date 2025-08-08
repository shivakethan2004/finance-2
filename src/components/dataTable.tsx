"use client";

import React from "react";
import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/src/components/ui/table";
import { TableSkeleton } from "@/src/components/skeletons/tableSkeleton";

/**
 * Reusable Table Component with sequential row animations
 *
 * @param {Object} props
 * @param {Array} props.columns - Array of column definitions with { key, header, className }
 * @param {Array} props.data - Array of data objects
 * @param {boolean} props.loading - Whether the table is in loading state
 * @param {Object} props.skeletonProps - Props for the TableSkeleton component (columns, rows)
 * @param {string} props.tableClassName - Additional classes for the table wrapper
 * @param {Function} props.renderCell - Custom cell renderer (row, column) => ReactNode
 * @param {string} props.linkColumnKey - Key of the column that should be rendered as a link
 * @param {string} props.linkBaseUrl - Base URL for the link column
 * @param {string} props.linkIdKey - Key in the row data that should be used as the link ID
 * @param {Function} props.onRowClick - Function to call when a row is clicked (row) => void
 * @param {number} props.animationDelay - Delay between each row animation in milliseconds (default: 100)
 */

interface Column {
  key: string;
  header: string;
  className?: string;
  cellClassName?: string;
  render?: (row: any) => React.ReactNode;
}

interface DataTableProps {
  columns: Column[];
  data: any[];
  loading?: boolean;
  skeletonProps?: { columns: number; rows: number };
  tableClassName?: string;
  renderCell?: (row: any, column: Column, index: number) => React.ReactNode;
  linkColumnKey?: string;
  linkBaseUrl?: string;
  linkIdKey?: string;
  onRowClick?: (row: any) => void;
  animationDelay?: number;
}

export function DataTable({
  columns,
  data,
  loading = false,
  skeletonProps = { columns: 4, rows: 4 },
  tableClassName = "",
  renderCell,
  linkColumnKey,
  linkBaseUrl,
  linkIdKey = "id",
  onRowClick,
  animationDelay = 100,
}: DataTableProps) {
  if (loading) {
    return (
      <TableSkeleton
        columns={skeletonProps.columns}
        rows={skeletonProps.rows}
      />
    );
  }

  return (
    <div className={tableClassName}>
      <Table>
        <TableHeader>
          <TableRow className="bg-[#1F756E33] hover:bg-[#1F756E33] border-none">
            {columns.map((column, index) => (
              <TableHead
                key={column.key}
                className={`text-center text-[#000000B2] ${
                  index === 0 ? `rounded-l-xl ${tableClassName}` : ""
                } ${index === columns.length - 1 ? "rounded-r-xl" : ""} ${
                  column.className || ""
                }`}
              >
                {column.header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {data?.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={columns.length}
                className="text-center py-6 text-gray-500"
              >
                No results found.
              </TableCell>
            </TableRow>
          ) : (
            data?.map((row, rowIndex) => (
              <TableRow
                key={row.id || rowIndex}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                className={`scale-in-center ${
                  onRowClick ? "cursor-pointer" : ""
                } `}
                style={{
                  animationDelay: `${rowIndex * animationDelay}ms`,
                }}
              >
                {columns.map((column) => (
                  <TableCell
                    key={`${row.id || rowIndex}-${column.key}`}
                    className={`text-center py-3 ${column.cellClassName || ""}`}
                  >
                    {renderCell ? (
                      renderCell(row, column, rowIndex)
                    ) : column.key === linkColumnKey ? (
                      <Link
                        href={`${linkBaseUrl}${row[linkIdKey] || ""}`}
                        className="hover:underline"
                      >
                        {row[column.key]}
                      </Link>
                    ) : column.render ? (
                      column.render(row)
                    ) : (
                      row[column.key]
                    )}
                  </TableCell>
                ))}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
