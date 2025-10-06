/**
 * RangeSlider Component
 * 
 * Dual-handle range slider for numeric filters.
 */

import {
  Box,
  RangeSlider as ChakraRangeSlider,
  RangeSliderTrack,
  RangeSliderFilledTrack,
  RangeSliderThumb,
  HStack,
  Text,
  VStack,
} from '@chakra-ui/react';
import { memo } from 'react';

export interface RangeSliderProps {
  /** Slider label */
  label: string;
  /** Minimum value */
  min: number;
  /** Maximum value */
  max: number;
  /** Current range */
  value: [number, number];
  /** Change handler */
  onChange: (value: [number, number]) => void;
  /** Format function for display */
  formatValue?: (value: number) => string;
  /** Step size */
  step?: number;
}

/**
 * RangeSlider Component
 * 
 * Dual-handle range slider for selecting numeric ranges.
 */
export const RangeSlider = memo<RangeSliderProps>(({
  label,
  min,
  max,
  value,
  onChange,
  formatValue = (v) => v.toString(),
  step = 1,
}) => {
  return (
    <VStack align="stretch" spacing={3}>
      <HStack justify="space-between">
        <Text fontSize="sm" fontWeight="medium" color="gray.700">
          {label}
        </Text>
        <Text fontSize="sm" color="gray.500">
          {formatValue(value[0])} - {formatValue(value[1])}
        </Text>
      </HStack>
      
      <Box px={2}>
        <ChakraRangeSlider
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={onChange}
          colorScheme="brand"
        >
          <RangeSliderTrack>
            <RangeSliderFilledTrack />
          </RangeSliderTrack>
          <RangeSliderThumb index={0} />
          <RangeSliderThumb index={1} />
        </ChakraRangeSlider>
      </Box>
      
      <HStack justify="space-between" fontSize="xs" color="gray.400">
        <Text>{formatValue(min)}</Text>
        <Text>{formatValue(max)}</Text>
      </HStack>
    </VStack>
  );
});

RangeSlider.displayName = 'RangeSlider';
