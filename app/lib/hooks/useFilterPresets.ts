/**
 * useFilterPresets Hook
 * 
 * Hook for managing filter presets with localStorage persistence.
 */

import { useState, useCallback, useEffect } from 'react';
import type { FilterPreset, FilterState } from '~/lib/types/filters';
import { generateId } from '~/utils/helpers';

const STORAGE_KEY = 'company_filter_presets';
const MAX_PRESETS = 5;

/**
 * Generate a human-readable name for a filter preset
 */
function generatePresetName(filters: FilterState): string {
  const parts: string[] = [];

  if (filters.search) {
    parts.push(`Search: "${filters.search}"`);
  }

  if (filters.growth_stage && filters.growth_stage.length > 0) {
    parts.push(filters.growth_stage.join(', '));
  }

  if (filters.customer_focus && filters.customer_focus.length > 0) {
    parts.push(filters.customer_focus.join(', '));
  }

  if (filters.rank_min !== undefined || filters.rank_max !== undefined) {
    parts.push(`Rank: ${filters.rank_min || 0}-${filters.rank_max || '∞'}`);
  }

  return parts.length > 0 ? parts.join(' • ') : 'Custom Filter';
}

/**
 * Hook for managing filter presets
 * 
 * Features:
 * - Save filter combinations
 * - Load saved presets
 * - Delete presets
 * - localStorage persistence
 * - Usage tracking
 * 
 * @returns Preset state and actions
 */
export function useFilterPresets() {
  const [presets, setPresets] = useState<FilterPreset[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Save to localStorage whenever presets change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(presets));
    } catch (error) {
      console.error('Failed to save filter presets:', error);
    }
  }, [presets]);

  /**
   * Add a new preset
   */
  const addPreset = useCallback((filters: FilterState, name?: string) => {
    const preset: FilterPreset = {
      id: generateId(),
      name: name || generatePresetName(filters),
      filters,
      timestamp: Date.now(),
      usageCount: 0,
    };

    setPresets((prev) => {
      // Add new preset at the beginning
      const updated = [preset, ...prev];
      // Keep only the most recent MAX_PRESETS (removes oldest)
      return updated.slice(0, MAX_PRESETS);
    });
  }, []);

  /**
   * Remove a preset
   */
  const removePreset = useCallback((id: string) => {
    setPresets((prev) => prev.filter((p) => p.id !== id));
  }, []);

  /**
   * Apply a preset and increment usage count
   */
  const applyPreset = useCallback((id: string): FilterState | null => {
    const preset = presets.find((p) => p.id === id);
    
    if (!preset) {
      return null;
    }

    // Increment usage count
    setPresets((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, usageCount: p.usageCount + 1 } : p
      )
    );

    return preset.filters;
  }, [presets]);

  /**
   * Get recent presets (sorted by timestamp)
   */
  const getRecentPresets = useCallback(() => {
    return [...presets].sort((a, b) => b.timestamp - a.timestamp);
  }, [presets]);

  /**
   * Get popular presets (sorted by usage count)
   */
  const getPopularPresets = useCallback(() => {
    return [...presets].sort((a, b) => b.usageCount - a.usageCount);
  }, [presets]);

  /**
   * Clear all presets
   */
  const clearPresets = useCallback(() => {
    setPresets([]);
  }, []);

  return {
    presets,
    addPreset,
    removePreset,
    applyPreset,
    getRecentPresets,
    getPopularPresets,
    clearPresets,
    maxPresets: MAX_PRESETS,
  };
}
