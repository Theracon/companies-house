/**
 * FilterChip Component
 *
 * Removable chip component for active filters.
 */

import { Tag, TagLabel, TagCloseButton } from "@chakra-ui/react";
import { memo } from "react";

export interface FilterChipProps {
  /** Chip label */
  label: string;
  /** Close handler */
  onRemove?: () => void;
}

/**
 * FilterChip Component
 *
 * Displays an active filter as a removable chip.
 */
export const FilterChip = memo<FilterChipProps>(
  ({ label, onRemove, ...props }) => {
    return (
      <Tag
        size="md"
        borderRadius="full"
        variant="solid"
        colorScheme="brand"
        py={1}
        px={3}
        {...props}
      >
        <TagLabel fontSize="sm">{label}</TagLabel>
        {onRemove && (
          <TagCloseButton
            onClick={onRemove}
            aria-label={`Remove ${label} filter`}
          />
        )}
      </Tag>
    );
  }
);

FilterChip.displayName = "FilterChip";
