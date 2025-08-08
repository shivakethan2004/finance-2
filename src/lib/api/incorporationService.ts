import apiClient from "./apiClient";

// types.ts
export interface Director {
  name: string;
  pan: string;
  identification_number: string;
  director_dsc: boolean;
  place_of_birth: string;
  indian_citizenship: boolean;
  indian_resident: boolean;
  occupation: string;
  occupation_type: string;
  educational_qualification: string;
  government_id: string;
  email_id: string;
  phone_number: string;
  split_percentage: number;
  authorized_capital_no_of_share: number;
  authorized_capital_value_per_share: number;
  subscribed_capital_no_of_share: number;
  subscribed_capital_value_per_share: number;
  allocation_of_shares: number;
  allocation_of_shares_percentage: number;
  designation?: string;
  // Document uploads
  pan_card?: string | File;
  aadhar_card?: string | File;
  proof_of_identity?: string | File;
  proof_of_address?: string | File;
  passport_size_photograph?: string | File;
  proof_of_ownership?: string | File;
  proof_of_utility?: string | File;
  signed_noc?: string | File;
}

export interface CompanyIncorporationFormData {
  unique_name1: string;
  unique_name2: string;
  proposed_name: string;
  objects_of_company: string;
  address_of_registered_office: string;
  email_of_proposed_co: string;
  phone_of_proposed_co: string;
  directors: Director[];
  authorized_capital?: number;
  total_amount_in?: number;
  allocation_of_share_capital?: string;
  total_amount_allocation?: number;
}

export interface CompanyIncorporationResponse {
  message: string;
  data: {
    company_id: number;
    proposed_name: string;
    directors_count: number;
  };
}

export interface FileData {
  [key: string]: File;
}

export const companyIncorporationService = {
  // Submit company incorporation request
  submitIncorporation: async (formData: FormData) => {
    const response = await apiClient.post(
      "/api/company-incorporation/",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response.data as CompanyIncorporationResponse;
  },

  // Get company incorporation data
  getIncorporationData: async () => {
    const response = await apiClient.get("/api/company-incorporation/");
    return response.data as CompanyIncorporationResponse;
  },
};
