import apiClient from "./apiClient";

export interface ITRResponse {
  id: number;
  name: string;
  pan_number: string;
  password: string;
  email: string;
  contact_number: string;
  current_address: string;
  bank_name: string | null;
  account_type: string | null;
  ifsc_code: string | null;
  account_number: string | null;
  name_as_per_bank: string | null;
  director_identification_number: string | null;
  foreign_assets: string | null;
  form_16: string;
  securities_statement: string;
  income_from_house_property: boolean;
  trade_in_securities: boolean;
  holds_unlisted_or_foreign_shares: boolean;
  is_director: boolean;
  income_from_business: boolean;
  has_foreign_account: boolean;
  stayed_in_india_180_days: boolean;
}

export interface ITRFullResponse {
  data: ITRResponse;
  isFiled: boolean;
}

export const itrService = {
  fileITR: async (formData: FormData) => {
    const response = await apiClient.post(
      "/api/companies/itr/file/",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response.data;
  },

  // Get submitted ITR data
  getITRData: async () => {
    const response = await apiClient.get("/api/companies/itr/file/");
    return response.data as ITRFullResponse;
  },
};
