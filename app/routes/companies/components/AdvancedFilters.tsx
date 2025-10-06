/**
 * AdvancedFilters Component
 * 
 * Advanced filtering options with range sliders and date inputs.
 */

import { memo } from 'react';
import {
  Box,
  VStack,
  Collapse,
  Button,
  useDisclosure,
  Divider,
} from '@chakra-ui/react';
import { HiChevronDown, HiChevronUp } from 'react-icons/hi';
import { RangeSlider } from '~/components/ui/form/RangeSlider';
import type { FilterState } from '~/lib/types/filters';
import { formatNumber, formatCurrency } from '~/utils/formatters';

export interface AdvancedFiltersProps {
  filters: FilterState;
  onFilterChange: (key: keyof FilterState, value: any) => void;
}

/**
 * AdvancedFilters Component
 * 
 * Provides advanced filtering options:
 * - Rank range slider
 * - Funding amount range slider
 * - Date range inputs (future enhancement)
 */
export const AdvancedFilters = memo<AdvancedFiltersProps>(({
  filters,
  onFilterChange,
}) => {
  const { isOpen, onToggle } = useDisclosure();

  // Rank range
  const rankRange: [number, number] = [
    filters.rank_min ?? 1,
    filters.rank_max ?? 1000,
  ];

  // Funding range (logarithmic scale for better UX)
  const fundingRange: [number, number] = [
    filters.funding_min ?? 0,
    filters.funding_max ?? 100000000,
  ];

  const handleRankChange = (values: [number, number]) => {
    onFilterChange('rank_min', values[0]);
    onFilterChange('rank_max', values[1]);
  };

  const handleFundingChange = (values: [number, number]) => {
    onFilterChange('funding_min', values[0]);
    onFilterChange('funding_max', values[1]);
  };

  return (
    <Box>
      <Button
        size="sm"
        variant="ghost"
        rightIcon={isOpen ? <HiChevronUp /> : <HiChevronDown />}
        onClick={onToggle}
        w="full"
        justifyContent="space-between"
      >
        Advanced Filters
      </Button>

      <Collapse in={isOpen} animateOpacity>
        <VStack
          spacing={6}
          align="stretch"
          mt={4}
          p={4}
          bg="gray.50"
          borderRadius="lg"
          borderWidth={1}
          borderColor="gray.100"
        >
          <RangeSlider
            label="Rank Range"
            min={1}
            max={1000}
            value={rankRange}
            onChange={handleRankChange}
            formatValue={(v) => `#${formatNumber(v)}`}
            step={1}
          />

          <Divider />

          <RangeSlider
            label="Funding Amount"
            min={0}
            max={100000000}
            value={fundingRange}
            onChange={handleFundingChange}
            formatValue={(v) => formatCurrency(v, { compact: true })}
            step={1000000}
          />
        </VStack>
      </Collapse>
    </Box>
  );
});

AdvancedFilters.displayName = 'AdvancedFilters';
