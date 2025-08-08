import { toast } from "sonner";
import apiClient from "./apiClient";
import Cookies from "js-cookie";

// Types
export interface Vendor {
  id: number;
  name: string;
  pan_number: string;
  gst_number?: string;
  gst_rate?: number;
  nature_of_service: string;
  tds_section: string;
  address: string;
  email: string;
  phone: string;
  contact_person: string;
  bank_name: string;
  account_number: string;
  ifsc_code: string;
  status?: string;
  created_by?: string;
  created_at?: string;
  updated_at?: string;
}

export interface VendorFilters {
  status?: string;
  start_date?: string;
  end_date?: string;
  search?: string;
  page?: number;
  page_size?: number;
}

// Updated to match actual API response structure
export interface VendorResponse {
  vendors: Vendor[];
  total_vendors: number;
  page: number;
  page_size: number;
}

const slug = Cookies.get("slug");

// Get vendors
export async function getVendors(
  filters: VendorFilters = {}
): Promise<VendorResponse> {
  try {
    const queryParams = new URLSearchParams();

    if (filters.status) queryParams.append("status", filters.status);
    if (filters.start_date)
      queryParams.append("start_date", filters.start_date);
    if (filters.end_date) queryParams.append("end_date", filters.end_date);
    if (filters.search) queryParams.append("search", filters.search);
    if (filters.page) queryParams.append("page", filters.page.toString());
    if (filters.page_size)
      queryParams.append("page_size", filters.page_size.toString());

    const url = `/api/companies/${slug}/vendors/?${queryParams.toString()}`;
    const response = await apiClient.get(url);
    return response.data;
  } catch (error) {
    console.error("Error fetching vendors:", error);
    toast.error("Failed to load vendors. Please try again.");
    return { vendors: [], total_vendors: 0, page: 1, page_size: 10 };
  }
}

// Get a specific vendor by ID
export async function getVendorById(id: number): Promise<Vendor | null> {
  try {
    const response = await apiClient.get(
      `/api/companies/${slug}/vendors/${id}/`
    );
    return response.data;
  } catch (error) {
    console.error(`Error fetching vendor ${id}:`, error);
    toast.error("Failed to load vendor details. Please try again.");
    return null;
  }
}

// Add a new vendor
export async function addVendor(
  vendorData: Omit<Vendor, "id">
): Promise<Vendor | null> {
  try {
    const response = await apiClient.post(
      `/api/companies/${slug}/vendors/add/`,
      vendorData
    );
    toast.success("Vendor added successfully");
    return response.data;
  } catch (error: any) {
    console.error("Error adding vendor:", error);
    const errorMessage =
      error.response?.data?.detail || "Failed to add vendor. Please try again.";
    toast.error(errorMessage);
    return null;
  }
}

// Update an existing vendor
export async function updateVendor(
  id: number,
  vendorData: Partial<Vendor>
): Promise<Vendor | null> {
  try {
    const response = await apiClient.put(
      `/api/companies/${slug}/vendors/${id}/update/`,
      vendorData
    );
    toast.success("Vendor updated successfully");
    return response.data;
  } catch (error: any) {
    console.error(`Error updating vendor ${id}:`, error);
    const errorMessage =
      error.response?.data?.detail ||
      "Failed to update vendor. Please try again.";
    toast.error(errorMessage);
    return null;
  }
}

// Delete a vendor
export async function deleteVendor(id: number): Promise<boolean> {
  try {
    await apiClient.delete(`/api/companies/${slug}/vendors/${id}/delete/`);
    toast.success("Vendor deleted successfully");
    return true;
  } catch (error) {
    console.error(`Error deleting vendor ${id}:`, error);
    toast.error("Failed to delete vendor. Please try again.");
    return false;
  }
}

// Approve a vendor
export async function approveVendor(id: number): Promise<boolean> {
  try {
    await apiClient.post(`/api/companies/${slug}/vendors/${id}/approve/`);
    toast.success("Vendor approved successfully");
    return true;
  } catch (error: any) {
    console.error(`Error approving vendor ${id}:`, error?.response.data.detail);
    toast.error(error?.response.data.detail);
    return false;
  }
}

// Reject a vendor
export async function rejectVendor(id: number): Promise<boolean> {
  try {
    await apiClient.post(`/api/companies/${slug}/vendors/${id}/reject/`);
    toast.success("Vendor rejected successfully");
    return true;
  } catch (error) {
    console.error(`Error rejecting vendor ${id}:`, error);
    toast.error("Failed to reject vendor. Please try again.");
    return false;
  }
}
