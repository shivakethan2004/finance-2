"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Check,
  X,
  Edit,
  CloudDownload,
  Search,
  Plus,
  Filter,
  Trash2,
} from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { PageHeader } from "@/src/components/layout/pageHeader";
import { DataTable } from "@/src/components/dataTable";
import { Input } from "@/src/components/ui/input";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select";
import {
  approveVendor,
  deleteVendor,
  getVendors,
  rejectVendor,
  VendorResponse,
} from "@/src/lib/api/vendorService";
import { useRouter } from "next/navigation";
import { formatDate } from "@/src/lib/utils";
import { ShadcnTablePagination } from "@/src/components/tablePagination";
import { InvoiceConfirmDialog } from "../invoice/_components/confirmDialog";
import { InvoiceStatusBadge } from "../invoice/_components/statusBadge";

export default function AccountingPage() {
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [vendorData, setVendorData] = useState<VendorResponse>({
    vendors: [],
    total_vendors: 0,
    page: 1,
    page_size: 10,
  });
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;
  const router = useRouter();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogAction, setDialogAction] = useState("");
  const [selectedVendorId, setSelectedVendorId] = useState<number | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchVendors = async () => {
    setLoading(true);
    try {
      const response = await getVendors({
        search: searchQuery,
        status: statusFilter === "all" ? "" : statusFilter,
        page: currentPage,
        page_size: pageSize,
      });
      setVendorData(response);
    } catch (error) {
      console.error("Failed to fetch vendors:", error);
      toast.error("Failed to load vendors. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVendors();
  }, [currentPage, statusFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentPage(1);
      fetchVendors();
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const openActionDialog = (action: string, id: number) => {
    setDialogAction(action);
    setSelectedVendorId(id);
    setDialogOpen(true);
  };

  const closeDialog = () => {
    setDialogOpen(false);
    setSelectedVendorId(null);
    setDialogAction("");
  };

  const handleConfirmAction = async () => {
    if (!selectedVendorId) return;

    setActionLoading(true);
    try {
      let success = false;

      if (dialogAction === "approve") {
        success = await approveVendor(selectedVendorId);
      } else if (dialogAction === "reject") {
        success = await rejectVendor(selectedVendorId);
      } else if (dialogAction === "delete") {
        success = await deleteVendor(selectedVendorId);
      }

      if (success) {
        fetchVendors();
      }
    } catch (error) {
      console.error(`Error ${dialogAction}ing vendor:`, error);
      toast.error(`Failed to ${dialogAction} vendor. Please try again.`);
    } finally {
      setActionLoading(false);
      closeDialog();
    }
  };

  const handleEdit = (id: number) => {
    router.push(`/admin/accounting/edit-vendor/${id}`);
  };

  const columns = [
    { key: "id", header: "Sr.no" },
    { key: "name", header: "Vendor name" },
    { key: "created_at", header: "Date" },
    { key: "status", header: "Status" },

    { key: "action", header: "Action" },
  ];

  const renderCell = (
    row: any,
    column: { key: string; header?: string },
    index: number
  ) => {
    if (column.key === "id") {
      return `${index + 1}.`;
    }

    if (column.key === "name") {
      return (
        <Link
          href={`/admin/accounting/vendor/${row.id}`}
          className="hover:underline font-medium text-primary"
        >
          {row.name}
        </Link>
      );
    }

    if (column.key === "created_at") {
      return row.created_at ? formatDate(row.created_at) : "-";
    }

    if (column.key === "status") {
      return <InvoiceStatusBadge status={row.status} />;
    }

    const vendorStatus = (row.status || "").toLowerCase();
    const isPending = !vendorStatus || vendorStatus === "pending";

    if (column.key === "action") {
      return (
        <div className="flex space-x-2 justify-center items-center">
          {isPending && (
            <>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 bg-[#1F756E33] text-primary hover:bg-[#1f756e60] hover:text-green-700"
                title="Approve"
                onClick={() => openActionDialog("approve", row.id)}
              >
                <Check className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 bg-red-100 text-red-600 hover:bg-red-200 hover:text-red-700"
                title="Reject"
                onClick={() => openActionDialog("reject", row.id)}
              >
                <X className="h-4 w-4" />
              </Button>
            </>
          )}

          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-blue-600 hover:bg-blue-200 hover:text-blue-700"
            title="Edit"
            onClick={() => handleEdit(row.id)}
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-gray-600 hover:bg-gray-200 hover:text-gray-700"
            title="Delete"
            onClick={() => openActionDialog("delete", row.id)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      );
    }

    return row[column.key] || "-";
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Accounting"
        description="Get a quick snapshot of the most important metrics and updates."
      />

      <div className="space-y-4">
        <h2 className="text-xl font-bold">Vendor Table</h2>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative ">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
              <Input
                type="text"
                placeholder="Search vendor name..."
                className="pl-10 pr-4 py-2 rounded-lg "
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="w-1/3">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="Approved">Approved</SelectItem>
                  <SelectItem value="Pending">Pending</SelectItem>
                  <SelectItem value="Rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex gap-2">
            <Button asChild variant="outline">
              <Link href="/admin/accounting/add-vendor">
                <Plus className="mr-2 h-4 w-4" /> Add vendor
              </Link>
            </Button>
          </div>
        </div>

        <DataTable
          columns={columns}
          data={vendorData.vendors}
          loading={loading}
          skeletonProps={{ columns: 6, rows: 4 }}
          renderCell={renderCell}
        />

        {vendorData.total_vendors > 0 && (
          <ShadcnTablePagination
            currentPage={currentPage}
            totalPages={Math.ceil(vendorData.total_vendors / pageSize)}
            totalItems={vendorData.total_vendors}
            itemsPerPage={pageSize}
            onPageChange={handlePageChange}
          />
        )}
      </div>

      {/* Confirmation Dialog */}
      <InvoiceConfirmDialog
        isOpen={dialogOpen}
        action={dialogAction}
        invoiceId={selectedVendorId}
        status=""
        loading={actionLoading}
        onConfirm={handleConfirmAction}
        onCancel={closeDialog}
      />
    </div>
  );
}
