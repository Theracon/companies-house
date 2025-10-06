/**
 * Tests for useSort Hook
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router';
import { useSort } from '../useSort';

function wrapper({ children }: { children: React.ReactNode }) {
  return <BrowserRouter>{children}</BrowserRouter>;
}

describe('useSort', () => {
  beforeEach(() => {
    window.history.pushState({}, '', '/');
  });

  it('should initialize with default sort', () => {
    const { result } = renderHook(() => useSort(), { wrapper });

    expect(result.current.sort).toEqual({ field: 'rank', order: 'desc' });
  });

  it('should initialize with custom default sort', () => {
    const { result } = renderHook(
      () => useSort({ field: 'name', order: 'asc' }),
      { wrapper }
    );

    expect(result.current.sort).toEqual({ field: 'name', order: 'asc' });
  });

  it('should update sort', () => {
    const { result } = renderHook(() => useSort(), { wrapper });

    act(() => {
      result.current.updateSort({ field: 'name', order: 'asc' });
    });

    waitFor(() => {
      expect(result.current.sort).toEqual({ field: 'name', order: 'asc' });
    });
  });

  it('should set sort field', () => {
    const { result } = renderHook(() => useSort(), { wrapper });

    act(() => {
      result.current.setSortField('name');
    });

    waitFor(() => {
      expect(result.current.sort.field).toBe('name');
      expect(result.current.sort.order).toBe('desc'); // keeps existing order
    });
  });

  it('should toggle sort order', () => {
    const { result } = renderHook(() => useSort(), { wrapper });

    act(() => {
      result.current.toggleSortOrder();
    });

    waitFor(() => {
      expect(result.current.sort.order).toBe('asc'); // was desc, now asc
    });

    act(() => {
      result.current.toggleSortOrder();
    });

    waitFor(() => {
      expect(result.current.sort.order).toBe('desc'); // toggled back
    });
  });

  it('should setSortBy with new field', () => {
    const { result } = renderHook(() => useSort(), { wrapper });

    act(() => {
      result.current.setSortBy('name');
    });

    waitFor(() => {
      expect(result.current.sort).toEqual({ field: 'name', order: 'asc' });
    });
  });

  it('should toggle order when setSortBy with same field', () => {
    const { result } = renderHook(
      () => useSort({ field: 'rank', order: 'asc' }),
      { wrapper }
    );

    act(() => {
      result.current.setSortBy('rank');
    });

    waitFor(() => {
      expect(result.current.sort.order).toBe('desc');
    });
  });
});
