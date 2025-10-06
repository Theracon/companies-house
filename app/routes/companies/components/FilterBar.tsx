/**
 * FilterBar Component
 * 
 * Main filter interface combining all filter components.
 */

import { memo } from 'react';
import { VStack, Divider } from '@chakra-ui/react';
import { SearchInput } from '~/components/ui/form/SearchInput';
import { QuickFilters } from './QuickFilters';
import { AdvancedFilters } from './AdvancedFilters';
import { ActiveFilters } from './ActiveFilters';
import { SavedFilters } from './SavedFilters';
import type { FilterState } from '~/lib/types/filters';
import type { FilterPreset } from '~/lib/types/filters';

export interface FilterBarProps {
  filters: FilterState;
  onFilterChange: (key: keyof FilterState, value: any) => void;
  onUpdateFilters: (filters: Partial<FilterState>) => void;
  onRemoveFilter: (key: keyof FilterState, value?: any) => void;
  onClearAll: () => void;
  resultCount?: number;
  isLoading?: boolean;
  // Saved filters props
  presets: FilterPreset[];
  onApplyPreset: (id: string) => void;
  onSavePreset: () => void;
  onDeletePreset: (id: string) => void;
  maxPresets: number;
}

/**
 * FilterBar Component
 * 
 * Complete filter interface with:
 * - Search input
 * - Quick filters
 * - Advanced filters (expandable)
 * - Active filters display
 * - Saved filter presets
 */
export const FilterBar = memo<FilterBarProps>(({
  filters,
  onFilterChange,
  onUpdateFilters,
  onRemoveFilter,
  onClearAll,
  resultCount,
  isLoading,
  presets,
  onApplyPreset,
  onSavePreset,
  onDeletePreset,
  maxPresets,
}) => {
  return (
    <VStack align="stretch" spacing={4}>
      {/* Search Input */}
      <SearchInput
        value={filters.search || ''}
        onChange={(value) => onFilterChange('search', value || undefined)}
        isLoading={isLoading}
        showShortcut
      />

      {/* Quick Filters and Saved Filters */}
      <QuickFilters
        filters={filters}
        onFilterChange={onFilterChange}
        onUpdateFilters={onUpdateFilters}
      />

      {/* Saved Filters */}
      <SavedFilters
        presets={presets}
        currentFilters={filters}
        onApplyPreset={onApplyPreset}
        onSavePreset={onSavePreset}
        onDeletePreset={onDeletePreset}
        maxPresets={maxPresets}
      />

      {/* Advanced Filters */}
      <AdvancedFilters
        filters={filters}
        onFilterChange={onFilterChange}
      />

      {/* Active Filters */}
      <ActiveFilters
        filters={filters}
        resultCount={resultCount}
        onRemoveFilter={onRemoveFilter}
        onClearAll={onClearAll}
      />

      <Divider />
    </VStack>
  );
});

FilterBar.displayName = 'FilterBar';
