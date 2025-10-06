/**
 * ActiveFilters Component
 *
 * Displays active filters as removable chips.
 */

import { memo, useMemo } from "react";
import { Box, HStack, Text, Button } from "@chakra-ui/react";
import { FilterChip } from "~/components/ui/FilterChip";
import type { FilterState } from "~/lib/types/filters";
import {
  formatGrowthStage,
  formatCustomerFocus,
  formatCurrency,
  formatNumber,
} from "~/utils/formatters";

export interface ActiveFiltersProps {
  filters: FilterState;
  resultCount?: number;
  onRemoveFilter: (key: keyof FilterState, value?: any) => void;
  onClearAll: () => void;
}

/**
 * ActiveFilters Component
 *
 * Displays active filters as removable chips with:
 * - Individual filter chips
 * - Result count
 * - Clear all button
 */
export const ActiveFilters = memo<ActiveFiltersProps>(
  ({ filters, onRemoveFilter, onClearAll }) => {
    // Generate filter chips
    const filterChips = useMemo(() => {
      const chips: Array<{ key: string; label: string; onRemove: () => void }> =
        [];

      // Search filter
      if (filters.search) {
        chips.push({
          key: "search",
          label: `Search: "${filters.search}"`,
          onRemove: () => onRemoveFilter("search"),
        });
      }

      // Growth stage filters
      if (filters.growth_stage && filters.growth_stage.length > 0) {
        filters.growth_stage.forEach((stage) => {
          chips.push({
            key: `growth_stage_${stage}`,
            label: formatGrowthStage(stage),
            onRemove: () => {
              const updated = filters.growth_stage!.filter((s) => s !== stage);
              onRemoveFilter(
                "growth_stage",
                updated.length > 0 ? updated : undefined
              );
            },
          });
        });
      }

      // Customer focus filters
      if (filters.customer_focus && filters.customer_focus.length > 0) {
        filters.customer_focus.forEach((focus) => {
          chips.push({
            key: `customer_focus_${focus}`,
            label: formatCustomerFocus(focus),
            onRemove: () => {
              const updated = filters.customer_focus!.filter(
                (f) => f !== focus
              );
              onRemoveFilter(
                "customer_focus",
                updated.length > 0 ? updated : undefined
              );
            },
          });
        });
      }

      // Funding type filters
      if (filters.last_funding_type && filters.last_funding_type.length > 0) {
        filters.last_funding_type.forEach((type) => {
          chips.push({
            key: `funding_type_${type}`,
            label: type,
            onRemove: () => {
              const updated = filters.last_funding_type!.filter(
                (t) => t !== type
              );
              onRemoveFilter(
                "last_funding_type",
                updated.length > 0 ? updated : undefined
              );
            },
          });
        });
      }

      // Rank range filter
      if (filters.rank_min !== undefined || filters.rank_max !== undefined) {
        const min = filters.rank_min ?? 1;
        const max = filters.rank_max ?? 1000;
        chips.push({
          key: "rank_range",
          label: `Rank: #${formatNumber(min)} - #${formatNumber(max)}`,
          onRemove: () => {
            onRemoveFilter("rank_min");
            onRemoveFilter("rank_max");
          },
        });
      }

      // Funding amount range filter
      if (
        filters.funding_min !== undefined ||
        filters.funding_max !== undefined
      ) {
        const min = filters.funding_min ?? 0;
        const max = filters.funding_max ?? 100000000;
        chips.push({
          key: "funding_range",
          label: `Funding: ${formatCurrency(min, {
            compact: true,
          })} - ${formatCurrency(max, { compact: true })}`,
          onRemove: () => {
            onRemoveFilter("funding_min");
            onRemoveFilter("funding_max");
          },
        });
      }

      return chips;
    }, [filters, onRemoveFilter]);

    // Don't render if no active filters
    if (filterChips.length === 0) {
      return null;
    }

    return (
      <Box
        p={4}
        bg="gray.50"
        borderRadius="lg"
        borderWidth={1}
        borderColor="gray.100"
      >
        <HStack spacing={3} align="center" flexWrap="wrap">
          <Text
            fontSize="sm"
            fontWeight="medium"
            color="gray.700"
            flexShrink={0}
          >
            Active Filters:
          </Text>

          {filterChips.map((chip) => (
            <FilterChip
              key={chip.key}
              label={chip.label}
              onRemove={chip.onRemove}
            />
          ))}

          <Button
            size="xs"
            variant="ghost"
            colorScheme="red"
            onClick={onClearAll}
            ml="auto"
            flexShrink={0}
          >
            Clear All
          </Button>
        </HStack>
      </Box>
    );
  }
);

ActiveFilters.displayName = "ActiveFilters";
