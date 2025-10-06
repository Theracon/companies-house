/**
 * Company Type Definitions
 * 
 * Type definitions for company-related data structures.
 */

/**
 * Company entity from the database
 */
export interface Company {
  id: string;
  name: string;
  domain: string;
  rank: number;
  description: string;
  createdAt: Date | string | null;
  growth_stage: string | null;
  last_funding_type: string | null;
  last_funding_amount: bigint | number | null;
  customer_focus: string | null;
}

/**
 * Company Data Transfer Object (for API responses)
 * Converts BigInt to number for JSON serialization
 */
export interface CompanyDTO {
  id: string;
  name: string;
  domain: string;
  rank: number;
  description: string;
  createdAt: string | null;
  growth_stage: string | null;
  last_funding_type: string | null;
  last_funding_amount: number | null;
  customer_focus: string | null;
}

/**
 * Paginated company response from API
 */
export interface CompanyResponse {
  data: CompanyDTO[];
  meta: PaginationMeta;
}

/**
 * Pagination metadata
 */
export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

/**
 * Growth stage enum values
 */
export type GrowthStage = 'seed' | 'early' | 'growing' | 'late' | 'exit';

/**
 * Customer focus enum values
 */
export type CustomerFocus = 'b2b' | 'b2c' | 'b2b_b2c' | 'b2c_b2b';

/**
 * Funding type enum values (common types)
 */
export type FundingType =
  | 'Angel'
  | 'Convertible Note'
  | 'Seed'
  | 'Series A'
  | 'Series B'
  | 'Series C'
  | 'Series D+'
  | 'Private Equity'
  | 'Venture'
  | 'Grant'
  | 'Debt Financing'
  | 'Other';
