import apiClient from "@/src/lib/api/apiClient";
import { toast } from "sonner";
import Cookies from "js-cookie";
import { formatDate } from "../utils";

export interface Invoice {
  id: number;
  invoice_number: string;
  invoice_date: string;
  order_number: string;
  currency: string;
  issued_by: string;
  issued_to: string;
  gross_amount: number;
  tds: number;
  net_amount: number;
  service_description: string;
  item_name: string;
  status: string;
  created_at: string;
  pdf: string;
  total_price: number;
  gst_amount: number;
  issued_to_address: string;
  issued_by_address: string;
}

export interface Task {
  id: number;
  task: string;
  startDate: string;
  endDate: string;
  status: string;
  originalData: Invoice;
}

export interface InvoiceResponse {
  results: Invoice[];
  total_invoices: number;
}

export interface InvoiceExport {
  download_url: string;
  filename: string;
}

const slug = Cookies.get("slug");

const getInvoices = async (
  page: number,
  pageSize: number,
  status?: string,
  dateFrom?: string,
  dateTo?: string
): Promise<InvoiceResponse> => {
  try {
    let url = `/api/${slug}/invoices/?page=${page}&page_size=${pageSize}`;

    if (status) {
      url += `&status=${status.toLowerCase()}`;
    }

    if (dateFrom) {
      url += `&invoice_date_after=${dateFrom}`;
    }

    if (dateTo) {
      url += `&invoice_date_before=${dateTo}`;
    }

    const response = await apiClient.get(url);
    return response.data;
  } catch (error) {
    console.error("Error fetching invoices:", error);
    toast.error("Failed to load invoices. Please try again.");
    return { results: [], total_invoices: 0 };
  }
};

const formatInvoicesForTable = (
  invoices: Invoice[],
  page: number,
  pageSize: number
): Task[] => {
  return invoices.map((invoice, index) => ({
    id: (page - 1) * pageSize + index + 1,
    task: invoice.issued_by || "N/A",
    startDate: invoice.invoice_date || new Date().toISOString().split("T")[0],
    endDate: invoice.created_at
      ? invoice.created_at.split("T")[0]
      : new Date().toISOString().split("T")[0],
    status: capitalizeFirstLetter(invoice.status),
    originalData: invoice,
  }));
};

const updateInvoiceStatus = async (
  invoiceId: number,
  status: string
): Promise<void> => {
  try {
    await apiClient.post(`/api/invoices/${invoiceId}/status/`, { status });
  } catch (error) {
    console.error(`Error updating invoice status:`, error);
    toast.error(`Failed to update invoice status. Please try again.`);
    throw error;
  }
};

const uploadInvoice = async (file: File): Promise<void> => {
  try {
    const formData = new FormData();
    formData.append("file", file);

    await apiClient.post("/api/upload-invoice/", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    toast.success("Invoice uploaded successfully");
  } catch (error) {
    console.error("Error uploading invoice:", error);
    toast.error("Failed to upload invoice. Please try again.");
    throw error;
  }
};

// Helper functions
const capitalizeFirstLetter = (string: string): string => {
  return string.charAt(0).toUpperCase() + string.slice(1);
};

export const exportCSV = async (
  queryParams: string | number
): Promise<InvoiceExport> => {
  try {
    const endpoint = `/api/invoices/export-csv?${queryParams}`;

    const response = await apiClient.get(endpoint);
    return response.data;
  } catch (error) {
    console.error("Error exporting CSV:", error);
    toast.error("Failed to export CSV. Please try again.");
    return { download_url: "", filename: "" };
  }
};

export const invoiceService = {
  getInvoices,
  formatInvoicesForTable,
  updateInvoiceStatus,
  uploadInvoice,
  formatDate,
  exportCSV,
};
