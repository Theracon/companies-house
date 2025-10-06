/**
 * Companies API Client
 * 
 * Client for interacting with the companies API endpoint.
 */

import type { CompanyResponse } from '~/lib/types/company';
import type { QueryParams } from '~/lib/types/api';
import type { FilterOptions } from '~/lib/types/filters';
import { buildQueryString } from '~/utils/helpers';

/**
 * Companies API Class
 * 
 * Provides methods for fetching company data from the API.
 */
export class CompaniesAPI {
  private static baseUrl = '/api/companies';

  /**
   * Get companies with filters, sorting, and pagination
   * 
   * @param params - Query parameters
   * @returns Company response with pagination metadata
   * @throws Error if the request fails
   */
  static async getCompanies(params: QueryParams): Promise<CompanyResponse> {
    const queryString = buildQueryString(params);
    const url = queryString ? `${this.baseUrl}?${queryString}` : this.baseUrl;

    const response = await fetch(url);

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(
        error.error?.message || `Failed to fetch companies: ${response.statusText}`
      );
    }

    return response.json();
  }

  /**
   * Get available filter options
   * 
   * This would typically be a separate endpoint, but for now
   * we'll fetch companies and extract unique values.
   * 
   * @returns Available filter options
   */
  static async getFilterOptions(): Promise<FilterOptions> {
    // In a real application, this would be a separate endpoint
    // For now, we'll return some default options
    // The actual implementation would query the database for distinct values
    
    return {
      growth_stages: ['seed', 'early', 'growing', 'late', 'exit'],
      customer_focuses: ['b2b', 'b2c', 'b2b_b2c', 'b2c_b2b'],
      funding_types: [
        'Angel',
        'Convertible Note',
        'Seed',
        'Series A',
        'Series B',
        'Series C',
        'Series D+',
        'Private Equity',
        'Venture',
        'Grant',
        'Debt Financing',
      ],
      rank_range: { min: 1, max: 1000 },
      funding_range: { min: 0, max: 100000000 },
    };
  }
}
