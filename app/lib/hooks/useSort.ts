/**
 * useSort Hook
 * 
 * Hook for managing sort state with URL synchronization.
 */

import { useState, useCallback, useEffect } from 'react';
import { useSearchParams } from 'react-router';
import type { SortOption } from '~/lib/types/filters';

/**
 * Hook for managing sort state
 * 
 * Features:
 * - URL synchronization
 * - Toggle sort direction
 * 
 * @param defaultSort - Default sort option
 * @returns Sort state and actions
 */
export function useSort(
  defaultSort: SortOption = { field: 'rank', order: 'desc' }
) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sort, setSort] = useState<SortOption>(() => {
    const sortField = searchParams.get('sort') as SortOption['field'] | null;
    const sortOrder = searchParams.get('order') as SortOption['order'] | null;

    return {
      field: sortField || defaultSort.field,
      order: sortOrder || defaultSort.order,
    };
  });

  // Sync with URL
  useEffect(() => {
    const sortField = searchParams.get('sort') as SortOption['field'] | null;
    const sortOrder = searchParams.get('order') as SortOption['order'] | null;

    if (sortField && sortOrder) {
      setSort({ field: sortField, order: sortOrder });
    }
  }, [searchParams]);

  /**
   * Update sort
   */
  const updateSort = useCallback(
    (newSort: SortOption) => {
      setSort(newSort);
      
      const params = new URLSearchParams(searchParams);
      params.set('sort', newSort.field);
      params.set('order', newSort.order);
      setSearchParams(params);
    },
    [searchParams, setSearchParams]
  );

  /**
   * Change sort field (keeps current order)
   */
  const setSortField = useCallback(
    (field: SortOption['field']) => {
      updateSort({ ...sort, field });
    },
    [sort, updateSort]
  );

  /**
   * Toggle sort order (keeps current field)
   */
  const toggleSortOrder = useCallback(() => {
    updateSort({
      ...sort,
      order: sort.order === 'asc' ? 'desc' : 'asc',
    });
  }, [sort, updateSort]);

  /**
   * Set sort by field, toggle order if same field
   */
  const setSortBy = useCallback(
    (field: SortOption['field']) => {
      if (field === sort.field) {
        toggleSortOrder();
      } else {
        updateSort({ field, order: 'asc' });
      }
    },
    [sort, toggleSortOrder, updateSort]
  );

  return {
    sort,
    updateSort,
    setSortField,
    toggleSortOrder,
    setSortBy,
  };
}
