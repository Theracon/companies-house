/**
 * Toolbar Component
 *
 * Displays result count and sort controls.
 */

import { memo } from "react";
import { HStack, Text, Divider } from "@chakra-ui/react";
import { SortControl } from "./SortControl";
import type { SortOption } from "~/lib/types/filters";
import { formatNumber } from "~/utils/formatters";

export interface ToolbarProps {
  resultCount?: number;
  totalCount?: number;
  sort: SortOption;
  onSortChange: (sort: SortOption) => void;
  isLoading?: boolean;
}

/**
 * Toolbar Component
 *
 * Displays:
 * - Result count
 * - Sort control
 */
export const Toolbar = memo<ToolbarProps>(
  ({ resultCount, totalCount, sort, onSortChange, isLoading }) => {
    return (
      <HStack
        justify="space-between"
        align="center"
        py={4}
        flexWrap="wrap"
        gap={4}
      >
        {/* Result Count */}
        <Text fontSize="sm" color="gray.600" fontWeight="medium">
          {isLoading ? (
            "Loading..."
          ) : resultCount !== undefined ? (
            <>
              Showing {formatNumber(resultCount)}
              {!!totalCount && totalCount !== resultCount && (
                <> of {formatNumber(totalCount)}</>
              )}{" "}
              {resultCount === 1 ? "company" : "companies"}
            </>
          ) : (
            "No results"
          )}
        </Text>

        <Divider
          orientation="vertical"
          h="20px"
          display={{ base: "none", md: "block" }}
        />

        {/* Sort Control */}
        <SortControl sort={sort} onSortChange={onSortChange} />
      </HStack>
    );
  }
);

Toolbar.displayName = "Toolbar";
