/**
 * FilterDropdown Component
 *
 * Multi-select dropdown for filters.
 */

import {
  Button,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  MenuDivider,
  Box,
  HStack,
  Text,
  Checkbox,
} from "@chakra-ui/react";
import { memo, type JSXElementConstructor, type ReactElement } from "react";
import { HiChevronDown } from "react-icons/hi";

export interface FilterOption {
  value: string;
  label: string;
}

export interface FilterDropdownProps {
  /** Dropdown label */
  label: string;
  /** Available options */
  options: FilterOption[];
  /** Selected values */
  selectedValues: string[];
  /** Change handler */
  onChange: (values: string[]) => void;
  /** Allow multiple selection */
  multiple?: boolean;
  /** Icon to display */
  icon?: ReactElement<unknown, string | JSXElementConstructor<any>> | undefined;
}

/**
 * FilterDropdown Component
 *
 * Multi-select dropdown for filtering options.
 */
export const FilterDropdown = memo<FilterDropdownProps>(
  ({ label, options, selectedValues, onChange, multiple = true, icon }) => {
    const handleToggle = (value: string) => {
      if (multiple) {
        const newValues = selectedValues.includes(value)
          ? selectedValues.filter((v) => v !== value)
          : [...selectedValues, value];
        onChange(newValues);
      } else {
        onChange([value]);
      }
    };

    const handleClearAll = () => {
      onChange([]);
    };

    const selectedCount = selectedValues.length;
    const displayLabel =
      selectedCount > 0 ? `${label} (${selectedCount})` : label;

    return (
      <Menu closeOnSelect={false}>
        <MenuButton
          as={Button}
          rightIcon={<HiChevronDown />}
          leftIcon={icon}
          variant="outline"
          size="sm"
          colorScheme={selectedCount > 0 ? "brand" : "gray"}
          borderWidth={2}
          borderColor={selectedCount > 0 ? "brand.500" : "gray.200"}
        >
          {displayLabel}
        </MenuButton>

        <MenuList maxH="300px" overflowY="auto">
          {options.length === 0 && (
            <Box px={3} py={2}>
              <Text fontSize="sm" color="gray.500">
                No options available
              </Text>
            </Box>
          )}

          {options.map((option) => (
            <MenuItem
              key={option.value}
              onClick={() => handleToggle(option.value)}
              closeOnSelect={!multiple}
            >
              <HStack spacing={3} width="100%">
                {multiple && (
                  <Checkbox
                    isChecked={selectedValues.includes(option.value)}
                    pointerEvents="none"
                  />
                )}
                <Text flex={1}>{option.label}</Text>
              </HStack>
            </MenuItem>
          ))}

          {multiple && selectedCount > 0 && (
            <>
              <MenuDivider />
              <MenuItem onClick={handleClearAll} color="red.500">
                Clear all
              </MenuItem>
            </>
          )}
        </MenuList>
      </Menu>
    );
  }
);

FilterDropdown.displayName = "FilterDropdown";
