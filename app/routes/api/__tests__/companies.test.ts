/**
 * Tests for Companies API Route
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { loader } from '../companies';
import { CompanyService } from '~/lib/services/companyService';

// Mock CompanyService
vi.mock('~/lib/services/companyService', () => ({
  CompanyService: {
    getCompanies: vi.fn(),
  },
}));

describe('Companies API Route', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should return companies with valid parameters', async () => {
    const mockResponse = {
      data: [
        {
          id: '1',
          name: 'Test Company',
          domain: 'test.com',
          rank: 1,
          description: 'Test',
          createdAt: '2024-01-15T00:00:00.000Z',
          growth_stage: 'seed',
          last_funding_type: 'Seed',
          last_funding_amount: 1000000,
          customer_focus: 'b2b',
        },
      ],
      meta: {
        total: 1,
        page: 1,
        limit: 20,
        totalPages: 1,
        hasNext: false,
        hasPrev: false,
      },
    };

    vi.mocked(CompanyService.getCompanies).mockResolvedValue(mockResponse);

    const request = new Request('http://localhost/api/companies?page=1&limit=20');
    const response = await loader({ request, params: {}, context: {} });

    const data = await response.json();
    expect(data).toEqual(mockResponse);
  });

  it('should handle search parameter', async () => {
    vi.mocked(CompanyService.getCompanies).mockResolvedValue({
      data: [],
      meta: {
        total: 0,
        page: 1,
        limit: 20,
        totalPages: 0,
        hasNext: false,
        hasPrev: false,
      },
    });

    const request = new Request('http://localhost/api/companies?search=test');
    await loader({ request, params: {}, context: {} });

    expect(CompanyService.getCompanies).toHaveBeenCalledWith(
      expect.objectContaining({
        search: 'test',
      })
    );
  });

  it('should handle array parameters', async () => {
    vi.mocked(CompanyService.getCompanies).mockResolvedValue({
      data: [],
      meta: {
        total: 0,
        page: 1,
        limit: 20,
        totalPages: 0,
        hasNext: false,
        hasPrev: false,
      },
    });

    const request = new Request(
      'http://localhost/api/companies?growth_stage=seed&growth_stage=early'
    );
    await loader({ request, params: {}, context: {} });

    expect(CompanyService.getCompanies).toHaveBeenCalledWith(
      expect.objectContaining({
        growth_stage: ['seed', 'early'],
      })
    );
  });

  it('should validate page number', async () => {
    const request = new Request('http://localhost/api/companies?page=0');
    const response = await loader({ request, params: {}, context: {} });

    expect(response.status).toBe(400);
    const data = await response.json();
    expect(data.error.code).toBe('INVALID_PAGE');
  });

  it('should validate limit', async () => {
    const request = new Request('http://localhost/api/companies?limit=0');
    const response = await loader({ request, params: {}, context: {} });

    expect(response.status).toBe(400);
    const data = await response.json();
    expect(data.error.code).toBe('INVALID_LIMIT');
  });

  it('should validate limit max value', async () => {
    const request = new Request('http://localhost/api/companies?limit=200');
    const response = await loader({ request, params: {}, context: {} });

    expect(response.status).toBe(400);
    const data = await response.json();
    expect(data.error.code).toBe('INVALID_LIMIT');
  });

  it('should validate sort field', async () => {
    const request = new Request('http://localhost/api/companies?sort=invalid');
    const response = await loader({ request, params: {}, context: {} });

    expect(response.status).toBe(400);
    const data = await response.json();
    expect(data.error.code).toBe('INVALID_SORT_FIELD');
  });

  it('should validate sort order', async () => {
    const request = new Request('http://localhost/api/companies?order=invalid');
    const response = await loader({ request, params: {}, context: {} });

    expect(response.status).toBe(400);
    const data = await response.json();
    expect(data.error.code).toBe('INVALID_SORT_ORDER');
  });

  it('should apply default pagination', async () => {
    vi.mocked(CompanyService.getCompanies).mockResolvedValue({
      data: [],
      meta: {
        total: 0,
        page: 1,
        limit: 20,
        totalPages: 0,
        hasNext: false,
        hasPrev: false,
      },
    });

    const request = new Request('http://localhost/api/companies');
    await loader({ request, params: {}, context: {} });

    expect(CompanyService.getCompanies).toHaveBeenCalledWith(
      expect.objectContaining({
        page: 1,
        limit: 20,
      })
    );
  });

  it('should apply default sort', async () => {
    vi.mocked(CompanyService.getCompanies).mockResolvedValue({
      data: [],
      meta: {
        total: 0,
        page: 1,
        limit: 20,
        totalPages: 0,
        hasNext: false,
        hasPrev: false,
      },
    });

    const request = new Request('http://localhost/api/companies');
    await loader({ request, params: {}, context: {} });

    expect(CompanyService.getCompanies).toHaveBeenCalledWith(
      expect.objectContaining({
        sort: 'rank',
        order: 'desc',
      })
    );
  });

  it('should handle service errors', async () => {
    vi.mocked(CompanyService.getCompanies).mockRejectedValue(
      new Error('Database error')
    );

    const request = new Request('http://localhost/api/companies');
    const response = await loader({ request, params: {}, context: {} });

    expect(response.status).toBe(500);
    const data = await response.json();
    expect(data.error.code).toBe('INTERNAL_ERROR');
  });

  it('should set cache headers', async () => {
    vi.mocked(CompanyService.getCompanies).mockResolvedValue({
      data: [],
      meta: {
        total: 0,
        page: 1,
        limit: 20,
        totalPages: 0,
        hasNext: false,
        hasPrev: false,
      },
    });

    const request = new Request('http://localhost/api/companies');
    const response = await loader({ request, params: {}, context: {} });

    expect(response.headers.get('Cache-Control')).toBe('public, max-age=60');
  });
});
