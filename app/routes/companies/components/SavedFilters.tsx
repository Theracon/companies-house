/**
 * SavedFilters Component
 * 
 * Displays and manages saved filter presets.
 */

import { memo } from 'react';
import {
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  MenuDivider,
  Button,
  HStack,
  Text,
  IconButton,
  Box,
  VStack,
} from '@chakra-ui/react';
import { HiBookmark, HiChevronDown, HiTrash } from 'react-icons/hi';
import type { FilterPreset, FilterState } from '~/lib/types/filters';
import { getRelativeTime } from '~/utils/formatters';

export interface SavedFiltersProps {
  presets: FilterPreset[];
  currentFilters: FilterState;
  onApplyPreset: (id: string) => void;
  onSavePreset: () => void;
  onDeletePreset: (id: string) => void;
  maxPresets: number;
}

/**
 * SavedFilters Component
 * 
 * Displays saved filter presets with:
 * - Dropdown menu of saved presets
 * - Usage count for each preset
 * - Delete option
 * - Save current filters button
 */
export const SavedFilters = memo<SavedFiltersProps>(({
  presets,
  currentFilters,
  onApplyPreset,
  onSavePreset,
  onDeletePreset,
  maxPresets,
}) => {
  const hasActiveFilters = Object.keys(currentFilters).length > 0;
  const hasPresets = presets.length > 0;

  return (
    <Menu closeOnSelect={false}>
      <MenuButton
        as={Button}
        leftIcon={<HiBookmark />}
        rightIcon={<HiChevronDown />}
        size="sm"
        variant="outline"
        colorScheme={hasPresets ? 'brand' : 'gray'}
      >
        Saved Filters {hasPresets && `(${presets.length})`}
      </MenuButton>

      <MenuList maxH="400px" overflowY="auto" minW="300px">
        {!hasPresets && (
          <Box px={4} py={3}>
            <Text fontSize="sm" color="gray.500">
              No saved filters yet
            </Text>
          </Box>
        )}

        {hasPresets && (
          <>
            <Box px={4} py={2}>
              <Text fontSize="xs" fontWeight="semibold" color="gray.500" textTransform="uppercase">
                Saved Filters
              </Text>
            </Box>

            {presets.map((preset) => (
              <MenuItem
                key={preset.id}
                onClick={() => onApplyPreset(preset.id)}
                px={4}
                py={3}
              >
                <HStack justify="space-between" w="full">
                  <VStack align="start" spacing={0} flex={1}>
                    <Text fontSize="sm" fontWeight="medium" noOfLines={1}>
                      {preset.name}
                    </Text>
                    <HStack spacing={2} fontSize="xs" color="gray.500">
                      <Text>
                        Saved {getRelativeTime(new Date(preset.timestamp))}
                      </Text>
                      <Text>•</Text>
                      <Text>
                        Used {preset.usageCount} time{preset.usageCount !== 1 ? 's' : ''}
                      </Text>
                    </HStack>
                  </VStack>

                  <IconButton
                    aria-label={`Delete ${preset.name}`}
                    icon={<HiTrash />}
                    size="xs"
                    variant="ghost"
                    colorScheme="red"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeletePreset(preset.id);
                    }}
                  />
                </HStack>
              </MenuItem>
            ))}
          </>
        )}

        {hasActiveFilters && (
          <>
            <MenuDivider />
            <MenuItem
              icon={<HiBookmark />}
              onClick={onSavePreset}
            >
              <VStack align="start" spacing={0}>
                <Text fontSize="sm">Save Current Filters</Text>
                {presets.length >= maxPresets && (
                  <Text fontSize="xs" color="orange.500">
                    Will replace oldest saved filter
                  </Text>
                )}
              </VStack>
            </MenuItem>
          </>
        )}

        {!hasActiveFilters && hasPresets && (
          <Box px={4} py={2} borderTopWidth={1} borderColor="gray.100">
            <Text fontSize="xs" color="gray.500">
              Apply filters to save new presets
            </Text>
          </Box>
        )}
      </MenuList>
    </Menu>
  );
});

SavedFilters.displayName = 'SavedFilters';
