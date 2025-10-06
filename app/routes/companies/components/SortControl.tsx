/**
 * SortControl Component
 * 
 * Dropdown for sorting companies.
 */

import { memo } from 'react';
import {
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Button,
  HStack,
  Text,
  Box,
} from '@chakra-ui/react';
import { HiChevronDown, HiSortAscending, HiSortDescending } from 'react-icons/hi';
import type { SortOption } from '~/lib/types/filters';

export interface SortControlProps {
  sort: SortOption;
  onSortChange: (sort: SortOption) => void;
}

interface SortOptionConfig {
  field: SortOption['field'];
  label: string;
  defaultOrder: SortOption['order'];
}

const sortOptions: SortOptionConfig[] = [
  { field: 'rank', label: 'Rank', defaultOrder: 'desc' },
  { field: 'name', label: 'Name', defaultOrder: 'asc' },
  { field: 'last_funding_amount', label: 'Funding', defaultOrder: 'desc' },
  { field: 'createdAt', label: 'Date Added', defaultOrder: 'desc' },
];

/**
 * SortControl Component
 * 
 * Provides sorting options with:
 * - Sort field selection
 * - Sort direction toggle
 * - Visual indicators for active sort
 */
export const SortControl = memo<SortControlProps>(({ sort, onSortChange }) => {
  // Get current sort option config
  const currentOption = sortOptions.find((opt) => opt.field === sort.field);

  // Format sort label for button
  const sortLabel = currentOption
    ? `${currentOption.label} (${
        sort.field === 'rank'
          ? sort.order === 'asc' ? 'Low to High' : 'High to Low'
          : sort.order === 'asc' ? 'Low to High' : 'High to Low'
      })`
    : 'Sort By';

  // Handle sort field change
  const handleSortFieldChange = (field: SortOption['field']) => {
    if (field === sort.field) {
      // Toggle order if same field
      onSortChange({
        field,
        order: sort.order === 'asc' ? 'desc' : 'asc',
      });
    } else {
      // Use default order for new field
      const option = sortOptions.find((opt) => opt.field === field);
      onSortChange({
        field,
        order: option?.defaultOrder || 'asc',
      });
    }
  };

  return (
    <Menu>
      <MenuButton
        as={Button}
        rightIcon={<HiChevronDown />}
        leftIcon={sort.order === 'asc' ? <HiSortAscending /> : <HiSortDescending />}
        size="sm"
        variant="outline"
      >
        {sortLabel}
      </MenuButton>

      <MenuList>
        {sortOptions.map((option) => {
          const isActive = sort.field === option.field;
          const currentOrder = isActive ? sort.order : option.defaultOrder;

          return (
            <MenuItem
              key={option.field}
              onClick={() => handleSortFieldChange(option.field)}
              bg={isActive ? 'brand.50' : undefined}
              _hover={{ bg: isActive ? 'brand.100' : 'gray.50' }}
            >
              <HStack justify="space-between" w="full">
                <Text fontWeight={isActive ? 'semibold' : 'normal'}>
                  {option.label}
                </Text>
                
                <HStack spacing={1} fontSize="xs" color="gray.500">
                  <Box as={currentOrder === 'asc' ? HiSortAscending : HiSortDescending} />
                  <Text>
                    {currentOrder === 'asc'
                      ? option.field === 'name'
                        ? 'A-Z'
                        : 'Low to High'
                      : option.field === 'name'
                      ? 'Z-A'
                      : 'High to Low'}
                  </Text>
                </HStack>
              </HStack>
            </MenuItem>
          );
        })}
      </MenuList>
    </Menu>
  );
});

SortControl.displayName = 'SortControl';
