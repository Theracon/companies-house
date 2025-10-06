/**
 * useCompanies Hook
 * 
 * React Query hook for fetching companies with caching.
 */

import { useInfiniteQuery, useQueryClient } from '@tanstack/react-query';
import { CompaniesAPI } from '~/lib/api/companies';
import type { FilterState, SortOption } from '~/lib/types/filters';

export interface UseCompaniesParams {
  filters: FilterState;
  sort: SortOption;
  limit?: number;
  enabled?: boolean;
}

/**
 * Hook for fetching companies with infinite scroll
 * 
 * Features:
 * - Automatic caching with React Query
 * - Infinite scroll data accumulation
 * - Stale-while-revalidate pattern
 * - Background refetching
 * 
 * @param params - Query parameters
 * @returns React Query infinite result
 */
export function useCompanies({
  filters,
  sort,
  limit = 20,
  enabled = true,
}: UseCompaniesParams) {
  return useInfiniteQuery({
    queryKey: ['companies', filters, sort],
    queryFn: ({ pageParam = 1 }) =>
      CompaniesAPI.getCompanies({
        ...filters,
        sort: sort.field,
        order: sort.order,
        page: pageParam,
        limit,
      }),
    getNextPageParam: (lastPage) => {
      return lastPage.meta.hasNext ? lastPage.meta.page + 1 : undefined;
    },
    initialPageParam: 1,
    enabled,
    staleTime: 60000, // Data is fresh for 1 minute
    gcTime: 300000, // Keep in cache for 5 minutes
    refetchOnWindowFocus: false, // Don't refetch on tab focus
    retry: 2, // Retry failed requests twice
  });
}

/**
 * Hook for prefetching next page of companies
 * 
 * This can be used to prefetch the next page for smoother pagination.
 */
export function usePrefetchCompanies() {
  const queryClient = useQueryClient();

  return {
    prefetchNextPage: (params: UseCompaniesParams, nextPage: number) => {
      queryClient.prefetchQuery({
        queryKey: ['companies', params.filters, params.sort, nextPage],
        queryFn: () =>
          CompaniesAPI.getCompanies({
            ...params.filters,
            sort: params.sort.field,
            order: params.sort.order,
            page: nextPage,
            limit: params.limit || 20,
          }),
      });
    },
  };
}
