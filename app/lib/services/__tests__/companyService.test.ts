/**
 * Tests for Company Service
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { CompanyService } from '../companyService';
import type { FilterState, SortOption } from '~/lib/types/filters';

// Mock Prisma client
vi.mock('~/utils/prisma.server', () => ({
  prisma: {
    company: {
      findMany: vi.fn(),
      count: vi.fn(),
      aggregate: vi.fn(),
    },
  },
}));

describe('CompanyService', () => {
  describe('buildWhereClause', () => {
    it('should build where clause for text search', () => {
      const filters: FilterState = {
        search: 'google',
      };

      const where = CompanyService.buildWhereClause(filters);

      expect(where.OR).toBeDefined();
      expect(where.OR).toHaveLength(3);
      expect(where.OR).toContainEqual({
        name: { contains: 'google', mode: 'insensitive' },
      });
    });

    it('should build where clause for growth stage filter', () => {
      const filters: FilterState = {
        growth_stage: ['seed', 'early'],
      };

      const where = CompanyService.buildWhereClause(filters);

      expect(where.growth_stage).toEqual({ in: ['seed', 'early'] });
    });

    it('should build where clause for customer focus filter', () => {
      const filters: FilterState = {
        customer_focus: ['b2b'],
      };

      const where = CompanyService.buildWhereClause(filters);

      expect(where.customer_focus).toEqual({ in: ['b2b'] });
    });

    it('should build where clause for funding type filter', () => {
      const filters: FilterState = {
        last_funding_type: ['Seed', 'Series A'],
      };

      const where = CompanyService.buildWhereClause(filters);

      expect(where.last_funding_type).toEqual({ in: ['Seed', 'Series A'] });
    });

    it('should build where clause for rank range', () => {
      const filters: FilterState = {
        rank_min: 1,
        rank_max: 100,
      };

      const where = CompanyService.buildWhereClause(filters);

      expect(where.rank).toEqual({ gte: 1, lte: 100 });
    });

    it('should build where clause for funding amount range', () => {
      const filters: FilterState = {
        funding_min: 1000000,
        funding_max: 10000000,
      };

      const where = CompanyService.buildWhereClause(filters);

      expect(where.last_funding_amount).toEqual({ gte: 1000000, lte: 10000000 });
    });

    it('should build where clause for date range', () => {
      const filters: FilterState = {
        date_from: '2024-01-01',
        date_to: '2024-12-31',
      };

      const where = CompanyService.buildWhereClause(filters);

      expect(where.createdAt).toBeDefined();
      expect(where.createdAt).toHaveProperty('gte');
      expect(where.createdAt).toHaveProperty('lte');
    });

    it('should handle multiple filters combined', () => {
      const filters: FilterState = {
        search: 'tech',
        growth_stage: ['seed'],
        rank_min: 1,
        rank_max: 50,
      };

      const where = CompanyService.buildWhereClause(filters);

      expect(where.OR).toBeDefined();
      expect(where.growth_stage).toEqual({ in: ['seed'] });
      expect(where.rank).toEqual({ gte: 1, lte: 50 });
    });

    it('should handle empty filters', () => {
      const filters: FilterState = {};
      const where = CompanyService.buildWhereClause(filters);

      expect(where).toEqual({});
    });

    it('should trim search text', () => {
      const filters: FilterState = {
        search: '  google  ',
      };

      const where = CompanyService.buildWhereClause(filters);

      expect(where.OR?.[0]).toEqual({
        name: { contains: 'google', mode: 'insensitive' },
      });
    });
  });

  describe('buildOrderBy', () => {
    it('should build order by for rank (inverted)', () => {
      const sort: SortOption = { field: 'rank', order: 'asc' };
      const orderBy = CompanyService.buildOrderBy(sort);

      // Rank should be inverted (asc becomes desc)
      expect(orderBy).toEqual({ rank: 'desc' });
    });

    it('should build order by for name', () => {
      const sort: SortOption = { field: 'name', order: 'asc' };
      const orderBy = CompanyService.buildOrderBy(sort);

      expect(orderBy).toEqual({ name: 'asc' });
    });

    it('should build order by for funding amount', () => {
      const sort: SortOption = { field: 'last_funding_amount', order: 'desc' };
      const orderBy = CompanyService.buildOrderBy(sort);

      expect(orderBy).toEqual({ last_funding_amount: 'desc' });
    });

    it('should build order by for date', () => {
      const sort: SortOption = { field: 'createdAt', order: 'desc' };
      const orderBy = CompanyService.buildOrderBy(sort);

      expect(orderBy).toEqual({ createdAt: 'desc' });
    });

    it('should invert desc to asc for rank', () => {
      const sort: SortOption = { field: 'rank', order: 'desc' };
      const orderBy = CompanyService.buildOrderBy(sort);

      expect(orderBy).toEqual({ rank: 'asc' });
    });
  });

  describe('toDTO', () => {
    it('should convert company to DTO', () => {
      const company = {
        id: '1',
        name: 'Test Company',
        domain: 'test.com',
        rank: 1,
        description: 'Test description',
        createdAt: new Date('2024-01-15'),
        growth_stage: 'seed',
        last_funding_type: 'Seed',
        last_funding_amount: BigInt(1000000),
        customer_focus: 'b2b',
      };

      const dto = CompanyService.toDTO(company);

      expect(dto.last_funding_amount).toBe(1000000);
      expect(dto.createdAt).toBe('2024-01-15T00:00:00.000Z');
    });

    it('should handle null funding amount', () => {
      const company = {
        id: '1',
        name: 'Test Company',
        domain: 'test.com',
        rank: 1,
        description: 'Test description',
        createdAt: new Date('2024-01-15'),
        growth_stage: null,
        last_funding_type: null,
        last_funding_amount: null,
        customer_focus: null,
      };

      const dto = CompanyService.toDTO(company);

      expect(dto.last_funding_amount).toBe(null);
    });

    it('should handle null createdAt', () => {
      const company = {
        id: '1',
        name: 'Test Company',
        domain: 'test.com',
        rank: 1,
        description: 'Test description',
        createdAt: null,
        growth_stage: null,
        last_funding_type: null,
        last_funding_amount: null,
        customer_focus: null,
      };

      const dto = CompanyService.toDTO(company);

      expect(dto.createdAt).toBe(null);
    });
  });
});
