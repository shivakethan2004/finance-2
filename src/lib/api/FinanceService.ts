// src/services/FinanceService.ts

import axios from 'axios';
const API_BASE_URL = 'https://api.probe42.in/probe_pro_sandbox';
const API_VERSION = '1.3';
const API_KEY = 'loEjkWwflB9PR49eGdByMaFStGh7xw8K7iTot1Yb';

const headers = {
  'accept': 'application/json',
  'x-api-version': API_VERSION,
  'x-api-key': API_KEY,
};

export type IdentifierType = 'PAN'; 

export interface CompanyDetailsResponse {
  [key: string]: any; // Update with exact structure if known
}

export interface LLPDetailsResponse {
  [key: string]: any; // Update with exact structure if known
}

// ---------------------
// 📊 FinanceService
// ---------------------
const FinanceService = {
  /**
   * Fetch comprehensive company details (for CIN or PAN)
   * @param cinOrPan - CIN or PAN of the company
   * @param identifierType - 'PAN' if a PAN is used, undefined if using CIN
   */
  async getCompanyComprehensiveDetails(
    cinOrPan: string,
    identifierType?: IdentifierType
  ): Promise<CompanyDetailsResponse> {
    const url = `${API_BASE_URL}/companies/${cinOrPan}/comprehensive-details`;

    const response = await axios.get(url, {
      headers,
      params: identifierType === 'PAN' ? { identifier_type: 'PAN' } : {},
    });

    return response.data.data.financials
;
  },

  /**
   * Fetch comprehensive LLP details (for LLPIN or PAN)
   * @param llpinOrPan - LLPIN or PAN of the LLP
   * @param identifierType - 'PAN' if a PAN is used, undefined if using LLPIN
   */
  async getLLPComprehensiveDetails(
    llpinOrPan: string,
    identifierType?: IdentifierType
  ): Promise<LLPDetailsResponse> {
    const url = `${API_BASE_URL}/llps/${llpinOrPan}/comprehensive-details`;

    const response = await axios.get(url, {
      headers,
      params: identifierType === 'PAN' ? { identifier_type: 'PAN' } : {},
    });

    return response.data;
  },
};

export default FinanceService;
