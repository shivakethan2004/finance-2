import apiClient from "./apiClient";

export interface CompanyServiceResponse {
  id: string;
  slug: string;
  name: string;
  email: string;
  phone: number;
  address: string;
  city: string;
  pincode: number;
  pan_number: string;
  gst_number: string;
  gst_rate: string;
  bank_name: string;
  account_number: string;
  ifsc_code: string;
  contact_person: string;
  nature_of_service: string;
  union_territory: string;
}

export const companyService = {
  getCompanyData: async () => {
    const response = await apiClient.get("/api/company/current/");
    return response.data as CompanyServiceResponse;
  },
};
