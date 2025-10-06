/**
 * Tests for useFilters Hook
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router';
import { useFilters } from '../useFilters';
import type { FilterState } from '~/lib/types/filters';

// Wrapper component for hooks that need router
function wrapper({ children }: { children: React.ReactNode }) {
  return <BrowserRouter>{children}</BrowserRouter>;
}

describe('useFilters', () => {
  beforeEach(() => {
    // Reset window location before each test
    window.history.pushState({}, '', '/');
  });

  it('should initialize with empty filters', () => {
    const { result } = renderHook(() => useFilters(), { wrapper });

    expect(result.current.filters).toEqual({});
    expect(result.current.hasActiveFilters).toBe(false);
    expect(result.current.activeFilterCount).toBe(0);
  });

  it('should update filters', () => {
    const { result } = renderHook(() => useFilters(), { wrapper });

    act(() => {
      result.current.updateFilters({ search: 'test' });
    });

    waitFor(() => {
      expect(result.current.filters.search).toBe('test');
      expect(result.current.hasActiveFilters).toBe(true);
    });
  });

  it('should set a specific filter', () => {
    const { result } = renderHook(() => useFilters(), { wrapper });

    act(() => {
      result.current.setFilter('growth_stage', ['seed']);
    });

    waitFor(() => {
      expect(result.current.filters.growth_stage).toEqual(['seed']);
    });
  });

  it('should remove a filter', () => {
    const { result } = renderHook(() => useFilters(), { wrapper });

    act(() => {
      result.current.updateFilters({ search: 'test', rank_min: 1 });
    });

    act(() => {
      result.current.removeFilter('search');
    });

    waitFor(() => {
      expect(result.current.filters.search).toBeUndefined();
      expect(result.current.filters.rank_min).toBe(1);
    });
  });

  it('should reset all filters', () => {
    const { result } = renderHook(() => useFilters(), { wrapper });

    act(() => {
      result.current.updateFilters({ 
        search: 'test', 
        rank_min: 1,
        growth_stage: ['seed']
      });
    });

    act(() => {
      result.current.resetFilters();
    });

    waitFor(() => {
      expect(result.current.filters).toEqual({});
      expect(result.current.hasActiveFilters).toBe(false);
    });
  });

  it('should replace all filters', () => {
    const { result } = renderHook(() => useFilters(), { wrapper });

    act(() => {
      result.current.updateFilters({ search: 'old' });
    });

    const newFilters: FilterState = { growth_stage: ['seed'], rank_min: 1 };

    act(() => {
      result.current.replaceFilters(newFilters);
    });

    waitFor(() => {
      expect(result.current.filters.search).toBeUndefined();
      expect(result.current.filters.growth_stage).toEqual(['seed']);
      expect(result.current.filters.rank_min).toBe(1);
    });
  });

  it('should count active filters correctly', () => {
    const { result } = renderHook(() => useFilters(), { wrapper });

    act(() => {
      result.current.updateFilters({
        search: 'test',
        growth_stage: ['seed', 'early'],
        rank_min: 1,
      });
    });

    waitFor(() => {
      // search (1) + growth_stage array length (2) + rank_min (1) = 4
      expect(result.current.activeFilterCount).toBe(4);
    });
  });

  it('should remove undefined and null values when updating', () => {
    const { result } = renderHook(() => useFilters(), { wrapper });

    act(() => {
      result.current.updateFilters({
        search: 'test',
        rank_min: undefined,
        rank_max: null as any,
      });
    });

    waitFor(() => {
      expect(result.current.filters).toEqual({ search: 'test' });
    });
  });

  it('should remove empty arrays when updating', () => {
    const { result } = renderHook(() => useFilters(), { wrapper });

    act(() => {
      result.current.updateFilters({
        search: 'test',
        growth_stage: [],
      });
    });

    waitFor(() => {
      expect(result.current.filters.growth_stage).toBeUndefined();
    });
  });
});
