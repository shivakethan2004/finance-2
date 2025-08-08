"use client";

import { useState, useEffect } from "react";
import { PageHeader } from "@/src/components/layout/pageHeader";
import { DataTable } from "@/src/components/dataTable";
import { toast } from "sonner";
import { invoiceService, Task } from "@/src/lib/api/invoiceService";
import { StatusFilter } from "./_components/statusFilter";
import { InvoiceUploadButton } from "./_components/uploadButton";
import { InvoiceTableCellRenderer } from "./_components/tableCellRender";
import { InvoiceConfirmDialog } from "./_components/confirmDialog";
import { InvoiceDetailDialog } from "./_components/detailsDialog";
import { ShadcnTablePagination } from "@/src/components/tablePagination";
import { Button } from "@/src/components/ui/button";
import { CloudDownload, Loader2, Trash2 } from "lucide-react";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [statusLoading, setStatusLoading] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);
  const [selectedInvoices, setSelectedInvoices] = useState<number[]>([]);
  const [isDownloading, setIsDownloading] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalInvoices, setTotalInvoices] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const itemsPerPage = 10;

  const [confirmDialog, setConfirmDialog] = useState({
    isOpen: false,
    action: "",
    invoiceId: null as number | null,
    status: "",
  });

  const [invoiceDetailDialog, setInvoiceDetailDialog] = useState({
    isOpen: false,
    invoice: null as any,
  });

  useEffect(() => {
    fetchInvoices(currentPage);
  }, [selectedStatus, currentPage]);

  const fetchInvoices = async (page: number) => {
    setLoading(true);
    try {
      const response = await invoiceService.getInvoices(
        page,
        itemsPerPage,
        selectedStatus || undefined
      );

      const formattedTasks = invoiceService.formatInvoicesForTable(
        response.results,
        page,
        itemsPerPage
      );

      setTasks(formattedTasks);
      setTotalInvoices(response.total_invoices);
      setTotalPages(Math.ceil(response.total_invoices / itemsPerPage));

      setSelectedInvoices([]);
    } catch (error) {
      toast.error("Failed to fetch invoices");
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleStatusChange = (status: string) => {
    setSelectedStatus(status || null);
    setCurrentPage(1);
  };

  const openConfirmDialog = (invoiceId: number, action: string) => {
    setConfirmDialog({
      isOpen: true,
      action,
      invoiceId,
      status: action === "approve" ? "approved" : "rejected",
    });
  };

  const closeConfirmDialog = () => {
    setConfirmDialog({
      isOpen: false,
      action: "",
      invoiceId: null,
      status: "",
    });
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

  const updateInvoiceStatus = async () => {
    if (!confirmDialog.invoiceId) return;

    setStatusLoading(true);
    try {
      await invoiceService.updateInvoiceStatus(
        confirmDialog.invoiceId,
        confirmDialog.status
      );
      toast.success(`Invoice ${confirmDialog.status} successfully`);
      fetchInvoices(currentPage);
      closeConfirmDialog();
    } catch (error) {
      toast.error(`Failed to ${confirmDialog.action} invoice`);
    } finally {
      setStatusLoading(false);
    }
  };

  // Checkbox handling functions
  const handleCheckboxChange = (id: number, checked: boolean) => {
    if (checked) {
      setSelectedInvoices((prev) => [...prev, id]);
    } else {
      setSelectedInvoices((prev) =>
        prev.filter((invoiceId) => invoiceId !== id)
      );
    }
  };

  const isInvoiceChecked = (id: number) => {
    return selectedInvoices.includes(id);
  };

  const handleCheckAll = (checked: boolean) => {
    if (checked) {
      // Get all invoice IDs from current page
      const allInvoiceIds = tasks
        .map((task) => task.originalData?.id)
        .filter((id) => id !== undefined) as number[];
      setSelectedInvoices(allInvoiceIds);
    } else {
      setSelectedInvoices([]);
    }
  };

  const isAllChecked =
    tasks.length > 0 &&
    tasks.every(
      (task) =>
        task.originalData?.id && selectedInvoices.includes(task.originalData.id)
    );

  // Export selected invoices as CSV
  const exportSelectedInvoices = async () => {
    if (selectedInvoices.length === 0) {
      toast.error("Please select at least one invoice to download");
      return;
    }

    setIsDownloading(true);
    try {
      const queryParams = selectedInvoices.map((id) => `ids=${id}`).join("&");
      const response = await invoiceService.exportCSV(queryParams);

      const { download_url, filename } = response;

      const link = document.createElement("a");
      link.href = download_url;
      link.download = filename || "invoices.csv";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast.success("CSV downloaded successfully");
    } catch (error) {
      toast.error("Failed to download CSV");
    } finally {
      setIsDownloading(false);
    }
  };

  const columns = [
    { key: "checkbox", header: "" },
    { key: "id", header: "Sr.no" },
    { key: "task", header: "Task" },
    { key: "startDate", header: "Start Date" },
    { key: "endDate", header: "End Date" },
    { key: "status", header: "Status" },
    { key: "action", header: "Action" },
  ];

  const handleUploadSuccess = () => {
    setCurrentPage(1);
    fetchInvoices(1);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Invoice"
        description="Get a quick snapshot of the most important metrics and updates."
      />

      <div className="space-y-4">
        <h2 className="text-xl font-bold">Today's tasks</h2>
        <div className="flex items-center justify-between">
          {/* Status Filter Component */}
          <div className="flex items-center gap-4">
            <div
              className={`flex items-center border border-gray-200 rounded-md ${
                selectedStatus ? "pr-2" : "pr-0"
              } `}
            >
              <StatusFilter
                selectedStatus={selectedStatus}
                onStatusChange={handleStatusChange}
              />
              {selectedStatus && (
                <Trash2
                  className="h-4 w-4 text-red-500 cursor-pointer"
                  onClick={() => handleStatusChange("")}
                />
              )}
            </div>

            {/* Download Selected Invoices Button */}
            {selectedInvoices.length > 0 && (
              <Button
                variant="outline"
                size="sm"
                className="flex items-center gap-2"
                onClick={exportSelectedInvoices}
                disabled={isDownloading}
              >
                {isDownloading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <CloudDownload className="h-4 w-4" />
                )}
                Download CSV ({selectedInvoices.length})
              </Button>
            )}
          </div>

          {/* Invoice Upload Button Component */}
          <InvoiceUploadButton onUploadSuccess={handleUploadSuccess} />
        </div>

        {/* Data Table with Cell Renderer */}
        <DataTable
          columns={columns}
          data={tasks}
          loading={loading}
          skeletonProps={{ columns: 6, rows: 10 }}
          renderCell={(row, column) =>
            InvoiceTableCellRenderer({
              row,
              column,
              onViewDetails: openInvoiceDetailDialog,
              onApprove: (id) => openConfirmDialog(id, "approve"),
              onReject: (id) => openConfirmDialog(id, "reject"),
              onCheckboxChange: handleCheckboxChange,
              isChecked: isInvoiceChecked,
              isAllChecked,
              onCheckAll: handleCheckAll,
            })
          }
        />

        {/* Pagination Component */}
        {!loading && (
          <ShadcnTablePagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalInvoices}
            itemsPerPage={itemsPerPage}
            onPageChange={handlePageChange}
          />
        )}
      </div>

      {/* Confirmation Dialog Component */}
      <InvoiceConfirmDialog
        isOpen={confirmDialog.isOpen}
        action={confirmDialog.action}
        invoiceId={confirmDialog.invoiceId}
        status={confirmDialog.status}
        loading={statusLoading}
        onConfirm={updateInvoiceStatus}
        onCancel={closeConfirmDialog}
      />

      {/* Invoice Detail Dialog Component */}
      <InvoiceDetailDialog
        isOpen={invoiceDetailDialog.isOpen}
        invoice={invoiceDetailDialog.invoice}
        onClose={closeInvoiceDetailDialog}
      />
    </div>
  );
}
