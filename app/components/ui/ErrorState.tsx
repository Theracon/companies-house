/**
 * ErrorState Component
 * 
 * Component for displaying error states with retry option.
 */

import { VStack, Heading, Text, Button, Box } from '@chakra-ui/react';
import { memo } from 'react';
import { HiExclamationCircle } from 'react-icons/hi';

export interface ErrorStateProps {
  /** Error title */
  title?: string;
  /** Error message */
  message?: string;
  /** Retry handler */
  onRetry?: () => void;
  /** Retry button text */
  retryText?: string;
}

/**
 * ErrorState Component
 * 
 * Displays an error state with optional retry button.
 */
export const ErrorState = memo<ErrorStateProps>(({
  title = 'Something went wrong',
  message = 'An error occurred while loading the data. Please try again.',
  onRetry,
  retryText = 'Try Again',
}) => {
  return (
    <VStack
      spacing={4}
      py={16}
      px={8}
      textAlign="center"
    >
      <Box fontSize="5xl" color="red.400">
        <HiExclamationCircle />
      </Box>
      
      <VStack spacing={2}>
        <Heading size="md" color="gray.700" fontWeight="semibold">
          {title}
        </Heading>
        
        <Text fontSize="sm" color="gray.500" maxW="md">
          {message}
        </Text>
      </VStack>
      
      {onRetry && (
        <Button
          colorScheme="brand"
          onClick={onRetry}
          mt={4}
        >
          {retryText}
        </Button>
      )}
    </VStack>
  );
});

ErrorState.displayName = 'ErrorState';
