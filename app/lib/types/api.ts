/**
 * API Type Definitions
 * 
 * Type definitions for API requests and responses.
 */

import type { FilterState, SortOption } from './filters';

/**
 * Generic API response wrapper
 */
export interface APIResponse<T> {
  data: T;
  meta?: Record<string, any>;
  error?: APIError;
}

/**
 * API error structure
 */
export interface APIError {
  message: string;
  code?: string;
  statusCode?: number;
  details?: Record<string, any>;
}

/**
 * Query parameters for company API
 */
export interface QueryParams extends FilterState {
  // Sorting
  sort?: SortOption['field'];
  order?: SortOption['order'];
  
  // Pagination
  page?: number;
  limit?: number;
}

/**
 * Pagination state
 */
export interface PaginationState {
  page: number;
  limit: number;
  hasMore: boolean;
}
