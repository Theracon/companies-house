/**
 * useFilters Hook
 * 
 * Hook for managing filter state with URL synchronization.
 */

import { useState, useCallback, useEffect } from 'react';
import { useSearchParams } from 'react-router';
import type { FilterState } from '~/lib/types/filters';

/**
 * Parse filter state from URL search params
 */
function parseFiltersFromURL(searchParams: URLSearchParams): FilterState {
  const filters: FilterState = {};

  // Text search
  const search = searchParams.get('search');
  if (search) filters.search = search;

  // Categorical filters (can be multiple)
  const growthStages = searchParams.getAll('growth_stage');
  if (growthStages.length > 0) filters.growth_stage = growthStages as any;

  const customerFocuses = searchParams.getAll('customer_focus');
  if (customerFocuses.length > 0) filters.customer_focus = customerFocuses as any;

  const fundingTypes = searchParams.getAll('last_funding_type');
  if (fundingTypes.length > 0) filters.last_funding_type = fundingTypes as any;

  // Numeric range filters
  const rankMin = searchParams.get('rank_min');
  if (rankMin) filters.rank_min = parseInt(rankMin, 10);

  const rankMax = searchParams.get('rank_max');
  if (rankMax) filters.rank_max = parseInt(rankMax, 10);

  const fundingMin = searchParams.get('funding_min');
  if (fundingMin) filters.funding_min = parseInt(fundingMin, 10);

  const fundingMax = searchParams.get('funding_max');
  if (fundingMax) filters.funding_max = parseInt(fundingMax, 10);

  // Date range filters
  const dateFrom = searchParams.get('date_from');
  if (dateFrom) filters.date_from = dateFrom;

  const dateTo = searchParams.get('date_to');
  if (dateTo) filters.date_to = dateTo;

  return filters;
}

/**
 * Convert filter state to URL search params
 */
function filtersToSearchParams(filters: FilterState): URLSearchParams {
  const params = new URLSearchParams();

  // Add each filter to params
  Object.entries(filters).forEach(([key, value]) => {
    if (value === undefined || value === null || value === '') return;

    if (Array.isArray(value)) {
      value.forEach((v) => params.append(key, String(v)));
    } else {
      params.set(key, String(value));
    }
  });

  return params;
}

/**
 * Hook for managing filter state
 * 
 * Features:
 * - URL synchronization
 * - Filter presets
 * - Reset filters
 * 
 * @returns Filter state and actions
 */
export function useFilters() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState<FilterState>(() =>
    parseFiltersFromURL(searchParams)
  );

  // Sync filters with URL
  useEffect(() => {
    const urlFilters = parseFiltersFromURL(searchParams);
    setFilters(urlFilters);
  }, [searchParams]);

  /**
   * Update filters
   */
  const updateFilters = useCallback(
    (newFilters: Partial<FilterState>) => {
      const updated = { ...filters, ...newFilters };
      
      // Remove undefined/null values
      Object.keys(updated).forEach((key) => {
        const value = updated[key as keyof FilterState];
        if (value === undefined || value === null || value === '') {
          delete updated[key as keyof FilterState];
        }
        // Remove empty arrays
        if (Array.isArray(value) && value.length === 0) {
          delete updated[key as keyof FilterState];
        }
      });

      setFilters(updated);
      setSearchParams(filtersToSearchParams(updated));
    },
    [filters, setSearchParams]
  );

  /**
   * Set a specific filter value
   */
  const setFilter = useCallback(
    <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
      updateFilters({ [key]: value });
    },
    [updateFilters]
  );

  /**
   * Remove a specific filter
   */
  const removeFilter = useCallback(
    (key: keyof FilterState) => {
      const updated = { ...filters };
      delete updated[key];
      setFilters(updated);
      setSearchParams(filtersToSearchParams(updated));
    },
    [filters, setSearchParams]
  );

  /**
   * Reset all filters
   */
  const resetFilters = useCallback(() => {
    setFilters({});
    setSearchParams(new URLSearchParams());
  }, [setSearchParams]);

  /**
   * Replace all filters (does not merge with existing)
   */
  const replaceFilters = useCallback(
    (newFilters: FilterState) => {
      const cleaned: Partial<FilterState> = {};
      
      // Remove undefined/null values and empty arrays
      (Object.keys(newFilters) as Array<keyof FilterState>).forEach((key) => {
        const value = newFilters[key];
        if (value !== undefined && value !== null && value !== '') {
          if (!Array.isArray(value) || value.length > 0) {
            cleaned[key] = value as any;
          }
        }
      });

      setFilters(cleaned);
      setSearchParams(filtersToSearchParams(cleaned));
    },
    [setSearchParams]
  );

  /**
   * Check if any filters are active
   */
  const hasActiveFilters = Object.keys(filters).length > 0;

  /**
   * Get active filter count
   */
  const activeFilterCount = Object.keys(filters).reduce((count, key) => {
    const value = filters[key as keyof FilterState];
    if (Array.isArray(value)) {
      return count + value.length;
    }
    return value ? count + 1 : count;
  }, 0);

  return {
    filters,
    updateFilters,
    setFilter,
    removeFilter,
    resetFilters,
    replaceFilters,
    hasActiveFilters,
    activeFilterCount,
  };
}
