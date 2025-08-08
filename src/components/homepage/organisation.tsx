"use client";

import { useState, useEffect } from "react";
import { Button } from "@/src/components/ui/button";
import { PageHeader } from "@/src/components/layout/pageHeader";
import { MetricCardSkeleton } from "@/src/components/skeletons/metricCardSkeleton";
import { DataTable } from "@/src/components/dataTable";
import { MetricCard } from "@/src/app/(users)/admin/dashboard/_components/metricCard";
import { toast } from "sonner";
import { ShadcnTablePagination } from "@/src/components/tablePagination";
import { invoiceService, Task } from "@/src/lib/api/invoiceService";
import { formatDate } from "@/src/lib/utils";
import { InvoiceDetailDialog } from "@/src/app/(users)/admin/invoice/_components/detailsDialog";

export function OrganizationHome() {
  const [loading, setLoading] = useState(true);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalInvoices, setTotalInvoices] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [metricsLoading, setMetricsLoading] = useState(true);
  const [approvedInvoicesCount, setApprovedInvoicesCount] = useState(0);
  const itemsPerPage = 10;

  const [invoiceDetailDialog, setInvoiceDetailDialog] = useState({
    isOpen: false,
    invoice: null as any,
  });

  useEffect(() => {
    fetchInvoices(currentPage);
    // fetchMetrics();
  }, [currentPage]);

  const fetchInvoices = async (page: number) => {
    setLoading(true);
    try {
      const response = await invoiceService.getInvoices(
        page,
        itemsPerPage,
        "pending"
      );

      const formattedTasks = invoiceService.formatInvoicesForTable(
        response.results,
        page,
        itemsPerPage
      );

      setTasks(formattedTasks);
      setTotalInvoices(response.total_invoices);
      setTotalPages(Math.ceil(response.total_invoices / itemsPerPage));
      setApprovedInvoicesCount(response.total_invoices);
    } catch (error) {
      toast.error("Failed to fetch invoices");
    } finally {
      setLoading(false);
    }
  };

  const openInvoiceDetailDialog = (invoice: any) => {
    setInvoiceDetailDialog({
      isOpen: true,
      invoice,
    });
  };

  const closeInvoiceDetailDialog = () => {
    setInvoiceDetailDialog({
      isOpen: false,
      invoice: null,
    });
  };

  // const fetchMetrics = async () => {
  //   setMetricsLoading(true);
  //   try {
  //     const approvedResponse = await invoiceService.getInvoices(
  //       1,
  //       1,
  //       "approved"
  //     );
  //     setApprovedInvoicesCount(approvedResponse.total_invoices);
  //   } catch (error) {
  //     console.error("Failed to fetch metrics:", error);
  //   } finally {
  //     setMetricsLoading(false);
  //   }
  // };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const columns = [
    { key: "id", header: "Sr.no" },
    { key: "task", header: "Task" },
    { key: "startDate", header: "Start Date" },
    { key: "endDate", header: "End Date" },
    { key: "status", header: "Status" },
  ];

  const renderCell = (row: { [key: string]: any }, column: any) => {
    if (column.key === "id") {
      return `${row.id}.`;
    }

    if (column.key === "task") {
      return (
        <button
          onClick={() => openInvoiceDetailDialog(row.originalData)}
          className="text-primary hover:text-primary-dark hover:underline focus:outline-none"
        >
          {row[column.key]}
        </button>
      );
    }

    if (column.key === "startDate" || column.key === "endDate") {
      return row[column.key] ? formatDate(row[column.key]) : "-";
    }

    if (column.key === "status") {
      return (
        <span
          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
            row.status.toLowerCase() === "completed" ||
            row.status.toLowerCase() === "approved"
              ? "bg-[#256E160D] text-[#256E16]"
              : row.status.toLowerCase() === "pending"
              ? "bg-[#FF770F0D] text-[#FF970F]"
              : "bg-[#FF3B300D] text-[#FF3B30]"
          }`}
        >
          {row.status}
        </span>
      );
    }

    return row[column.key];
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Welcome, Atul"
        description="Get a quick snapshot of the most important metrics and updates."
      />

      {loading ? (
        <div className="flex flex-wrap gap-4">
          <div className="w-[220px]">
            <MetricCardSkeleton />
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap gap-4">
          <div className="w-[220px]">
            <MetricCard
              title="Total approved invoices"
              value={approvedInvoicesCount}
              percentageChange={0}
              linkHref="/admin/invoice"
            />
          </div>
        </div>
      )}

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">Pending invoices</h2>
        </div>

        <DataTable
          columns={columns}
          data={tasks}
          loading={loading}
          skeletonProps={{ columns: 5, rows: 10 }}
          linkColumnKey="task"
          linkBaseUrl="/admin/invoice"
          renderCell={renderCell}
        />

        {!loading && tasks.length > 0 && (
          <ShadcnTablePagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalInvoices}
            itemsPerPage={itemsPerPage}
            onPageChange={handlePageChange}
          />
        )}

        <InvoiceDetailDialog
          isOpen={invoiceDetailDialog.isOpen}
          invoice={invoiceDetailDialog.invoice}
          onClose={closeInvoiceDetailDialog}
        />
      </div>
    </div>
  );
}
