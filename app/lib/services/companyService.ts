/**
 * Company Service
 * 
 * Business logic layer for company operations.
 * Handles database queries and data transformation.
 */

import { Prisma } from '@prisma/client';
import { prisma } from '~/utils/prisma.server';
import type { CompanyDTO, CompanyResponse } from '~/lib/types/company';
import type { FilterState, SortOption, FilterOptions } from '~/lib/types/filters';
import type { QueryParams } from '~/lib/types/api';

/**
 * Company Service Class
 * 
 * Provides methods for retrieving and filtering company data.
 */
export class CompanyService {
  /**
   * Build Prisma where clause from filter state
   * 
   * @param filters - The filter state
   * @returns Prisma where clause
   */
  static buildWhereClause(filters: FilterState): Prisma.CompanyWhereInput {
    const where: Prisma.CompanyWhereInput = {};

    // Text search (search across name, domain, and description)
    if (filters.search && filters.search.trim()) {
      const searchTerm = filters.search.trim();
      where.OR = [
        { name: { contains: searchTerm, mode: 'insensitive' } },
        { domain: { contains: searchTerm, mode: 'insensitive' } },
        { description: { contains: searchTerm, mode: 'insensitive' } },
      ];
    }

    // Growth stage filter (multiple values)
    if (filters.growth_stage && filters.growth_stage.length > 0) {
      where.growth_stage = { in: filters.growth_stage };
    }

    // Customer focus filter (multiple values)
    if (filters.customer_focus && filters.customer_focus.length > 0) {
      where.customer_focus = { in: filters.customer_focus };
    }

    // Funding type filter (multiple values)
    if (filters.last_funding_type && filters.last_funding_type.length > 0) {
      where.last_funding_type = { in: filters.last_funding_type };
    }

    // Rank range filter
    if (filters.rank_min !== undefined || filters.rank_max !== undefined) {
      where.rank = {};
      if (filters.rank_min !== undefined) {
        where.rank.gte = filters.rank_min;
      }
      if (filters.rank_max !== undefined) {
        where.rank.lte = filters.rank_max;
      }
    }

    // Funding amount range filter
    if (filters.funding_min !== undefined || filters.funding_max !== undefined) {
      where.last_funding_amount = {};
      if (filters.funding_min !== undefined) {
        where.last_funding_amount.gte = filters.funding_min;
      }
      if (filters.funding_max !== undefined) {
        where.last_funding_amount.lte = filters.funding_max;
      }
    }

    // Date range filter
    if (filters.date_from || filters.date_to) {
      where.createdAt = {};
      if (filters.date_from) {
        where.createdAt.gte = new Date(filters.date_from);
      }
      if (filters.date_to) {
        where.createdAt.lte = new Date(filters.date_to);
      }
    }

    return where;
  }

  /**
   * Build Prisma order by clause from sort option
   * 
   * @param sort - The sort option
   * @returns Prisma order by clause
   */
  static buildOrderBy(sort: SortOption): Prisma.CompanyOrderByWithRelationInput {
    // For rank, invert the order since lower rank numbers are "better"
    // desc (High to Low) should show rank #1 before rank #100
    // asc (Low to High) should show rank #100 before rank #1
    const actualOrder = sort.field === 'rank' 
      ? (sort.order === 'asc' ? 'desc' : 'asc')
      : sort.order;
    
    return {
      [sort.field]: actualOrder,
    };
  }

  /**
   * Convert BigInt to number for JSON serialization
   * 
   * @param company - The company object from database
   * @returns Company DTO
   */
  static toDTO(company: any): CompanyDTO {
    return {
      ...company,
      last_funding_amount: company.last_funding_amount 
        ? Number(company.last_funding_amount) 
        : null,
      createdAt: company.createdAt 
        ? company.createdAt.toISOString() 
        : null,
    };
  }

  /**
   * Get paginated companies with filters and sorting
   * 
   * @param params - Query parameters
   * @returns Paginated company response
   */
  static async getCompanies(params: QueryParams): Promise<CompanyResponse> {
    const {
      page = 1,
      limit = 20,
      sort = 'rank',
      order = 'desc',
      ...filters
    } = params;

    // Build where clause
    const where = this.buildWhereClause(filters);

    // Exclude companies without funding data when sorting by funding
    if (sort === 'last_funding_amount') {
      if (where.last_funding_amount && typeof where.last_funding_amount === 'object') {
        // Merge with existing funding filters
        where.last_funding_amount = {
          ...where.last_funding_amount,
          not: null,
        };
      } else {
        // No existing funding filters
        where.last_funding_amount = { not: null };
      }
    }

    // Build order by clause
    const orderBy = this.buildOrderBy({ field: sort, order });

    // Calculate pagination
    const skip = (page - 1) * limit;

    // Execute queries in parallel
    const [companies, total] = await Promise.all([
      prisma.company.findMany({
        where,
        orderBy,
        skip,
        take: limit,
      }),
      prisma.company.count({ where }),
    ]);

    // Convert to DTOs
    const data = companies.map(this.toDTO);

    // Calculate pagination metadata
    const totalPages = Math.ceil(total / limit);
    const hasNext = page < totalPages;
    const hasPrev = page > 1;

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages,
        hasNext,
        hasPrev,
      },
    };
  }

  /**
   * Get available filter options from database
   * 
   * This queries distinct values for categorical fields
   * and min/max for numeric fields.
   * 
   * @returns Available filter options
   */
  static async getFilterOptions(): Promise<FilterOptions> {
    // Get distinct values for categorical fields
    const [growthStages, customerFocuses, fundingTypes] = await Promise.all([
      prisma.company.findMany({
        where: { growth_stage: { not: null } },
        select: { growth_stage: true },
        distinct: ['growth_stage'],
      }),
      prisma.company.findMany({
        where: { customer_focus: { not: null } },
        select: { customer_focus: true },
        distinct: ['customer_focus'],
      }),
      prisma.company.findMany({
        where: { last_funding_type: { not: null } },
        select: { last_funding_type: true },
        distinct: ['last_funding_type'],
      }),
    ]);

    // Get min/max for numeric fields
    const [rankStats, fundingStats] = await Promise.all([
      prisma.company.aggregate({
        _min: { rank: true },
        _max: { rank: true },
      }),
      prisma.company.aggregate({
        _min: { last_funding_amount: true },
        _max: { last_funding_amount: true },
      }),
    ]);

    return {
      growth_stages: growthStages
        .map((g) => g.growth_stage)
        .filter((g): g is string => g !== null) as any[],
      customer_focuses: customerFocuses
        .map((c) => c.customer_focus)
        .filter((c): c is string => c !== null) as any[],
      funding_types: fundingTypes
        .map((f) => f.last_funding_type)
        .filter((f): f is string => f !== null) as any[],
      rank_range: {
        min: rankStats._min.rank || 0,
        max: rankStats._max.rank || 1000,
      },
      funding_range: {
        min: fundingStats._min.last_funding_amount 
          ? Number(fundingStats._min.last_funding_amount) 
          : 0,
        max: fundingStats._max.last_funding_amount 
          ? Number(fundingStats._max.last_funding_amount) 
          : 100000000,
      },
    };
  }

  /**
   * Get total count of companies matching filters
   * 
   * @param filters - The filter state
   * @returns Total count
   */
  static async getCompanyCount(filters: FilterState): Promise<number> {
    const where = this.buildWhereClause(filters);
    return prisma.company.count({ where });
  }
}
