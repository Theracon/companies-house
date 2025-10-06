/**
 * QuickFilters Component
 * 
 * Quick access filters for common filtering options.
 */

import { memo } from 'react';
import { HStack, Button } from '@chakra-ui/react';
import { HiSparkles, HiTrendingUp, HiCash, HiUsers } from 'react-icons/hi';
import { FilterDropdown } from '~/components/ui/form/FilterDropdown';
import type { FilterState } from '~/lib/types/filters';
import { formatGrowthStage, formatCustomerFocus } from '~/utils/formatters';

export interface QuickFiltersProps {
  filters: FilterState;
  onFilterChange: (key: keyof FilterState, value: any) => void;
  onUpdateFilters: (filters: Partial<FilterState>) => void;
}

/**
 * QuickFilters Component
 * 
 * Provides quick access to common filters:
 * - Growth Stage
 * - Customer Focus
 * - Funding Type
 * - Top 100 companies toggle
 */
export const QuickFilters = memo<QuickFiltersProps>(({
  filters,
  onFilterChange,
  onUpdateFilters,
}) => {
  // Growth stage options
  const growthStageOptions = [
    { value: 'seed', label: formatGrowthStage('seed') },
    { value: 'early', label: formatGrowthStage('early') },
    { value: 'growing', label: formatGrowthStage('growing') },
    { value: 'late', label: formatGrowthStage('late') },
    { value: 'exit', label: formatGrowthStage('exit') },
  ];

  // Customer focus options
  const customerFocusOptions = [
    { value: 'b2b', label: formatCustomerFocus('b2b') },
    { value: 'b2c', label: formatCustomerFocus('b2c') },
    { value: 'b2b_b2c', label: formatCustomerFocus('b2b_b2c') },
    { value: 'b2c_b2b', label: formatCustomerFocus('b2c_b2b') },
  ];

  // Funding type options
  const fundingTypeOptions = [
    { value: 'Angel', label: 'Angel' },
    { value: 'Seed', label: 'Seed' },
    { value: 'Series A', label: 'Series A' },
    { value: 'Series B', label: 'Series B' },
    { value: 'Series C', label: 'Series C' },
    { value: 'Series D+', label: 'Series D+' },
    { value: 'Convertible Note', label: 'Convertible Note' },
    { value: 'Private Equity', label: 'Private Equity' },
    { value: 'Venture', label: 'Venture' },
    { value: 'Grant', label: 'Grant' },
    { value: 'Debt Financing', label: 'Debt Financing' },
    { value: 'Other', label: 'Other' },
  ];

  // Check if Top 100 filter is active
  const isTop100Active = filters.rank_min === 1 && filters.rank_max === 100;

  // Toggle Top 100 filter
  const toggleTop100 = () => {
    if (isTop100Active) {
      onUpdateFilters({ rank_min: undefined, rank_max: undefined });
    } else {
      onUpdateFilters({ rank_min: 1, rank_max: 100 });
    }
  };

  return (
    <HStack spacing={3} flexWrap="wrap">
      <FilterDropdown
        label="Growth Stage"
        icon={<HiTrendingUp />}
        options={growthStageOptions}
        selectedValues={filters.growth_stage || []}
        onChange={(values) => onFilterChange('growth_stage', values)}
      />

      <FilterDropdown
        label="Customer Focus"
        icon={<HiUsers />}
        options={customerFocusOptions}
        selectedValues={filters.customer_focus || []}
        onChange={(values) => onFilterChange('customer_focus', values)}
      />

      <FilterDropdown
        label="Funding Type"
        icon={<HiCash />}
        options={fundingTypeOptions}
        selectedValues={filters.last_funding_type || []}
        onChange={(values) => onFilterChange('last_funding_type', values)}
      />

      <Button
        leftIcon={<HiSparkles />}
        size="sm"
        variant="outline"
        colorScheme={isTop100Active ? 'brand' : 'gray'}
        onClick={toggleTop100}
        borderWidth={2}
        borderColor={isTop100Active ? 'brand.500' : 'gray.200'}
      >
        Top 100
      </Button>
    </HStack>
  );
});

QuickFilters.displayName = 'QuickFilters';
