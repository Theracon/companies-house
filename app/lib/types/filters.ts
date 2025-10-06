/**
 * Filter Type Definitions
 * 
 * Type definitions for filtering and sorting functionality.
 */

import type { GrowthStage, CustomerFocus, FundingType } from './company';

/**
 * Filter state
 * Represents all active filters
 */
export interface FilterState {
  // Text search
  search?: string;
  
  // Categorical filters
  growth_stage?: GrowthStage[];
  customer_focus?: CustomerFocus[];
  last_funding_type?: FundingType[];
  
  // Numeric range filters
  rank_min?: number;
  rank_max?: number;
  funding_min?: number;
  funding_max?: number;
  
  // Date range filters
  date_from?: string;
  date_to?: string;
}

/**
 * Sort options
 */
export interface SortOption {
  field: 'rank' | 'name' | 'last_funding_amount' | 'createdAt';
  order: 'asc' | 'desc';
}

/**
 * Available filter options (from database)
 * Used to populate filter dropdowns
 */
export interface FilterOptions {
  growth_stages: GrowthStage[];
  customer_focuses: CustomerFocus[];
  funding_types: FundingType[];
  rank_range: { min: number; max: number };
  funding_range: { min: number; max: number };
}

/**
 * Filter preset
 * Allows users to save and reuse filter combinations
 */
export interface FilterPreset {
  id: string;
  name: string;
  filters: FilterState;
  timestamp: number;
  usageCount: number;
}

/**
 * Filter presets store
 */
export interface FilterPresetsStore {
  presets: FilterPreset[];
  maxPresets: number;
  addPreset: (filters: FilterState, name?: string) => void;
  removePreset: (id: string) => void;
  applyPreset: (id: string) => FilterState | null;
  getRecentPresets: () => FilterPreset[];
}
