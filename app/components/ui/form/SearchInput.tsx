/**
 * SearchInput Component
 *
 * Enhanced search input with debouncing and keyboard shortcuts.
 */

import {
  Input,
  InputGroup,
  InputLeftElement,
  InputRightElement,
  IconButton,
  Spinner,
  Kbd,
  HStack,
} from "@chakra-ui/react";
import type { InputProps } from "@chakra-ui/react";
import { memo, useEffect, useRef, useState, useCallback } from "react";
import { HiSearch, HiX } from "react-icons/hi";
import { debounce } from "~/utils/helpers";

export interface SearchInputProps extends Omit<InputProps, "onChange"> {
  /** Search value */
  value: string;
  /** Change handler (debounced) */
  onChange: (value: string) => void;
  /** Debounce delay in ms */
  debounceDelay?: number;
  /** Loading state */
  isLoading?: boolean;
  /** Show keyboard shortcut hint */
  showShortcut?: boolean;
}

/**
 * SearchInput Component
 *
 * Search input with debouncing, loading state, and keyboard shortcuts.
 */
export const SearchInput = memo<SearchInputProps>(
  ({
    value,
    onChange,
    debounceDelay = 300,
    isLoading = false,
    showShortcut = true,
    placeholder = "Search companies, domains...",
    ...props
  }) => {
    const [localValue, setLocalValue] = useState(value);
    const inputRef = useRef<HTMLInputElement>(null);

    // Debounced onChange
    const debouncedOnChange = useCallback(
      debounce((newValue: string) => {
        onChange(newValue);
      }, debounceDelay),
      [onChange, debounceDelay]
    );

    // Update local value when prop changes
    useEffect(() => {
      setLocalValue(value);
    }, [value]);

    // Handle input change
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;
      setLocalValue(newValue);
      debouncedOnChange(newValue);
    };

    // Handle clear
    const handleClear = () => {
      setLocalValue("");
      onChange("");
      inputRef.current?.focus();
    };

    // Keyboard shortcut (⌘K or Ctrl+K)
    useEffect(() => {
      const handleKeyDown = (e: KeyboardEvent) => {
        if ((e.metaKey || e.ctrlKey) && e.key === "k") {
          e.preventDefault();
          inputRef.current?.focus();
        }
      };

      if (showShortcut) {
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
      }
    }, [showShortcut]);

    return (
      <InputGroup size="lg">
        <InputLeftElement pointerEvents="none">
          <HiSearch color="gray" />
        </InputLeftElement>

        <Input
          ref={inputRef}
          value={localValue}
          onChange={handleChange}
          placeholder={placeholder}
          variant="filled"
          {...props}
        />

        <InputRightElement width="auto" pr={2}>
          <HStack spacing={2}>
            {isLoading && <Spinner size="sm" color="brand.500" />}

            {localValue && !isLoading && (
              <IconButton
                aria-label="Clear search"
                icon={<HiX />}
                size="xs"
                variant="ghost"
                borderRadius="full"
                onClick={handleClear}
              />
            )}

            {!localValue && showShortcut && <Kbd>⌘K</Kbd>}
          </HStack>
        </InputRightElement>
      </InputGroup>
    );
  }
);

SearchInput.displayName = "SearchInput";
