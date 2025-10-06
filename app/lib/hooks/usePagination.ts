/**
 * usePagination Hook
 * 
 * Hook for managing pagination state with URL synchronization.
 */

import { useState, useCallback, useEffect } from 'react';
import { useSearchParams } from 'react-router';
import type { PaginationState } from '~/lib/types/api';

/**
 * Hook for managing pagination state
 * 
 * Features:
 * - URL synchronization
 * - Page navigation
 * - Configurable page size
 * 
 * @param defaultLimit - Default items per page
 * @returns Pagination state and actions
 */
export function usePagination(defaultLimit: number = 20) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [pagination, setPagination] = useState<PaginationState>(() => {
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || String(defaultLimit), 10);

    return {
      page: Math.max(1, page),
      limit: Math.max(1, Math.min(limit, 100)), // Max 100 per page
      hasMore: false,
    };
  });

  // Sync with URL
  useEffect(() => {
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || String(defaultLimit), 10);

    setPagination((prev) => ({
      ...prev,
      page: Math.max(1, page),
      limit: Math.max(1, Math.min(limit, 100)),
    }));
  }, [searchParams, defaultLimit]);

  /**
   * Update pagination state
   */
  const updatePagination = useCallback(
    (updates: Partial<PaginationState>) => {
      const newPagination = { ...pagination, ...updates };
      setPagination(newPagination);

      const params = new URLSearchParams(searchParams);
      params.set('page', String(newPagination.page));
      params.set('limit', String(newPagination.limit));
      setSearchParams(params);
    },
    [pagination, searchParams, setSearchParams]
  );

  /**
   * Go to specific page
   */
  const goToPage = useCallback(
    (page: number) => {
      updatePagination({ page: Math.max(1, page) });
    },
    [updatePagination]
  );

  /**
   * Go to next page
   */
  const nextPage = useCallback(() => {
    if (pagination.hasMore) {
      goToPage(pagination.page + 1);
    }
  }, [pagination.hasMore, pagination.page, goToPage]);

  /**
   * Go to previous page
   */
  const prevPage = useCallback(() => {
    if (pagination.page > 1) {
      goToPage(pagination.page - 1);
    }
  }, [pagination.page, goToPage]);

  /**
   * Change page size
   */
  const setPageSize = useCallback(
    (limit: number) => {
      updatePagination({ limit: Math.max(1, Math.min(limit, 100)), page: 1 });
    },
    [updatePagination]
  );

  /**
   * Reset to first page
   */
  const resetPage = useCallback(() => {
    goToPage(1);
  }, [goToPage]);

  /**
   * Update hasMore flag (called after data fetch)
   */
  const setHasMore = useCallback(
    (hasMore: boolean) => {
      setPagination((prev) => ({ ...prev, hasMore }));
    },
    []
  );

  return {
    pagination,
    goToPage,
    nextPage,
    prevPage,
    setPageSize,
    resetPage,
    setHasMore,
  };
}
