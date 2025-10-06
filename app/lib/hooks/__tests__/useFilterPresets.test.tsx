/**
 * Tests for useFilterPresets Hook
 */

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useFilterPresets } from '../useFilterPresets';
import type { FilterState } from '~/lib/types/filters';

describe('useFilterPresets', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should initialize with empty presets', () => {
    const { result } = renderHook(() => useFilterPresets());

    expect(result.current.presets).toEqual([]);
    expect(result.current.maxPresets).toBe(5);
  });

  it('should add a preset', () => {
    const { result } = renderHook(() => useFilterPresets());

    const filters: FilterState = { search: 'test', growth_stage: ['seed'] };

    act(() => {
      result.current.addPreset(filters);
    });

    expect(result.current.presets).toHaveLength(1);
    expect(result.current.presets[0].filters).toEqual(filters);
    expect(result.current.presets[0].usageCount).toBe(0);
  });

  it('should add preset with custom name', () => {
    const { result } = renderHook(() => useFilterPresets());

    const filters: FilterState = { search: 'test' };

    act(() => {
      result.current.addPreset(filters, 'My Custom Filter');
    });

    expect(result.current.presets[0].name).toBe('My Custom Filter');
  });

  it('should generate preset name from filters', () => {
    const { result } = renderHook(() => useFilterPresets());

    const filters: FilterState = { 
      search: 'test',
      growth_stage: ['seed'],
    };

    act(() => {
      result.current.addPreset(filters);
    });

    expect(result.current.presets[0].name).toContain('test');
    expect(result.current.presets[0].name).toContain('seed');
  });

  it('should limit presets to max (5)', () => {
    const { result } = renderHook(() => useFilterPresets());

    // Add 7 presets
    for (let i = 0; i < 7; i++) {
      act(() => {
        result.current.addPreset({ search: `test${i}` });
      });
    }

    // Should only keep the last 5
    expect(result.current.presets).toHaveLength(5);
    expect(result.current.presets[0].filters.search).toBe('test6');
    expect(result.current.presets[4].filters.search).toBe('test2');
  });

  it('should remove a preset', () => {
    const { result } = renderHook(() => useFilterPresets());

    act(() => {
      result.current.addPreset({ search: 'test1' });
      result.current.addPreset({ search: 'test2' });
    });

    const presetId = result.current.presets[0].id;

    act(() => {
      result.current.removePreset(presetId);
    });

    expect(result.current.presets).toHaveLength(1);
    expect(result.current.presets[0].filters.search).toBe('test1');
  });

  it('should apply preset and increment usage count', () => {
    const { result } = renderHook(() => useFilterPresets());

    const filters: FilterState = { search: 'test' };

    act(() => {
      result.current.addPreset(filters);
    });

    const presetId = result.current.presets[0].id;

    let appliedFilters: FilterState | null = null;

    act(() => {
      appliedFilters = result.current.applyPreset(presetId);
    });

    expect(appliedFilters).toEqual(filters);
    expect(result.current.presets[0].usageCount).toBe(1);
  });

  it('should return null when applying non-existent preset', () => {
    const { result } = renderHook(() => useFilterPresets());

    let appliedFilters: FilterState | null = null;

    act(() => {
      appliedFilters = result.current.applyPreset('non-existent-id');
    });

    expect(appliedFilters).toBeNull();
  });

  it('should get recent presets sorted by timestamp', async () => {
    const { result } = renderHook(() => useFilterPresets());

    act(() => {
      result.current.addPreset({ search: 'old' });
    });

    // Wait a bit to ensure different timestamps
    await new Promise(resolve => setTimeout(resolve, 10));

    act(() => {
      result.current.addPreset({ search: 'new' });
    });

    const recent = result.current.getRecentPresets();

    expect(recent[0].filters.search).toBe('new');
    expect(recent[1].filters.search).toBe('old');
  });

  it('should persist to localStorage', () => {
    const { result } = renderHook(() => useFilterPresets());

    act(() => {
      result.current.addPreset({ search: 'test' });
    });

    const stored = localStorage.getItem('company_filter_presets');
    expect(stored).toBeTruthy();

    const parsed = JSON.parse(stored!);
    expect(parsed).toHaveLength(1);
    expect(parsed[0].filters.search).toBe('test');
  });

  it('should load from localStorage on mount', () => {
    // Manually set localStorage
    const preset = {
      id: 'test-id',
      name: 'Test Preset',
      filters: { search: 'test' },
      timestamp: Date.now(),
      usageCount: 5,
    };

    localStorage.setItem('company_filter_presets', JSON.stringify([preset]));

    const { result } = renderHook(() => useFilterPresets());

    expect(result.current.presets).toHaveLength(1);
    expect(result.current.presets[0].filters.search).toBe('test');
    expect(result.current.presets[0].usageCount).toBe(5);
  });

  it('should clear all presets', () => {
    const { result } = renderHook(() => useFilterPresets());

    act(() => {
      result.current.addPreset({ search: 'test1' });
      result.current.addPreset({ search: 'test2' });
    });

    expect(result.current.presets).toHaveLength(2);

    act(() => {
      result.current.clearPresets();
    });

    expect(result.current.presets).toHaveLength(0);
  });
});
