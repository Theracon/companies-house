/**
 * Companies API Route
 * 
 * Handles requests for company data with filtering, sorting, and pagination.
 * 
 * GET /api/companies
 * Query Parameters:
 *   - search: string (search across name, domain, description)
 *   - growth_stage: string[] (filter by growth stage)
 *   - customer_focus: string[] (filter by customer focus)
 *   - last_funding_type: string[] (filter by funding type)
 *   - rank_min: number (minimum rank)
 *   - rank_max: number (maximum rank)
 *   - funding_min: number (minimum funding amount)
 *   - funding_max: number (maximum funding amount)
 *   - date_from: string (filter by creation date from)
 *   - date_to: string (filter by creation date to)
 *   - sort: 'rank' | 'name' | 'last_funding_amount' | 'createdAt'
 *   - order: 'asc' | 'desc'
 *   - page: number (default: 1)
 *   - limit: number (default: 20, max: 100)
 */

import type { Route } from './+types/companies';
import { CompanyService } from '~/lib/services/companyService';
import type { QueryParams } from '~/lib/types/api';

/**
 * Parse query parameters from URL
 * 
 * Handles type conversion and array parsing
 */
function parseQueryParams(request: Request): QueryParams {
  const url = new URL(request.url);
  const params = url.searchParams;

  // Helper to get array values (e.g., ?growth_stage=seed&growth_stage=early)
  const getArray = (key: string): string[] | undefined => {
    const values = params.getAll(key);
    return values.length > 0 ? values : undefined;
  };

  // Helper to get number value
  const getNumber = (key: string): number | undefined => {
    const value = params.get(key);
    if (value === null || value === '') return undefined;
    const num = parseInt(value, 10);
    return isNaN(num) ? undefined : num;
  };

  // Helper to get string value
  const getString = (key: string): string | undefined => {
    const value = params.get(key);
    return value || undefined;
  };

  // Get raw page and limit values for validation
  const rawPage = getNumber('page');
  const rawLimit = getNumber('limit');

  return {
    // Text search
    search: getString('search'),

    // Categorical filters
    growth_stage: getArray('growth_stage') as any,
    customer_focus: getArray('customer_focus') as any,
    last_funding_type: getArray('last_funding_type') as any,

    // Numeric range filters
    rank_min: getNumber('rank_min'),
    rank_max: getNumber('rank_max'),
    funding_min: getNumber('funding_min'),
    funding_max: getNumber('funding_max'),

    // Date range filters
    date_from: getString('date_from'),
    date_to: getString('date_to'),

    // Sorting
    sort: (getString('sort') as any) || 'rank',
    order: (getString('order') as any) || 'desc',

    // Pagination (preserve raw values if provided, otherwise use defaults)
    page: rawPage !== undefined ? rawPage : 1,
    limit: rawLimit !== undefined ? rawLimit : 20,
  };
}

/**
 * GET /api/companies
 * 
 * Returns paginated company list with optional filters and sorting
 */
export async function loader({ request }: Route.LoaderArgs) {
  try {
    // Parse query parameters
    const params = parseQueryParams(request);

    // Validate pagination parameters
    if (params.page !== undefined && params.page < 1) {
      return Response.json(
        {
          error: {
            message: 'Page number must be greater than 0',
            code: 'INVALID_PAGE',
          },
        },
        { status: 400 }
      );
    }

    if (params.limit !== undefined && (params.limit < 1 || params.limit > 100)) {
      return Response.json(
        {
          error: {
            message: 'Limit must be between 1 and 100',
            code: 'INVALID_LIMIT',
          },
        },
        { status: 400 }
      );
    }

    // Validate sort field
    const validSortFields = ['rank', 'name', 'last_funding_amount', 'createdAt'];
    if (params.sort && !validSortFields.includes(params.sort)) {
      return Response.json(
        {
          error: {
            message: `Invalid sort field. Must be one of: ${validSortFields.join(', ')}`,
            code: 'INVALID_SORT_FIELD',
          },
        },
        { status: 400 }
      );
    }

    // Validate sort order
    const validSortOrders = ['asc', 'desc'];
    if (params.order && !validSortOrders.includes(params.order)) {
      return Response.json(
        {
          error: {
            message: `Invalid sort order. Must be one of: ${validSortOrders.join(', ')}`,
            code: 'INVALID_SORT_ORDER',
          },
        },
        { status: 400 }
      );
    }

    // Get companies from service
    const response = await CompanyService.getCompanies(params);

    // Return successful response
    return Response.json(response, {
      headers: {
        'Cache-Control': 'public, max-age=60', // Cache for 1 minute
      },
    });
  } catch (error) {
    console.error('Error fetching companies:', error);

    // Return error response
    return Response.json(
      {
        error: {
          message: 'Failed to fetch companies',
          code: 'INTERNAL_ERROR',
          details: error instanceof Error ? error.message : 'Unknown error',
        },
      },
      { status: 500 }
    );
  }
}
