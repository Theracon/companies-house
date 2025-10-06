/**
 * LoadingState Component
 * 
 * Loading skeleton components for various content types.
 */

import { Box, Skeleton, SkeletonCircle, VStack, HStack, SimpleGrid } from '@chakra-ui/react';
import { memo } from 'react';

export interface LoadingStateProps {
  /** Type of loading state */
  type?: 'card' | 'list' | 'table';
  /** Number of skeleton items */
  count?: number;
}

/**
 * Card Loading Skeleton
 */
const CardSkeleton = memo(() => (
  <Box
    p={6}
    borderWidth={1}
    borderColor="gray.100"
    borderRadius="xl"
    bg="white"
  >
    <HStack spacing={4} mb={4}>
      <SkeletonCircle size="12" />
      <VStack align="start" flex={1} spacing={2}>
        <Skeleton height="20px" width="60%" />
        <Skeleton height="16px" width="40%" />
      </VStack>
    </HStack>
    
    <VStack spacing={2} align="start">
      <Skeleton height="14px" width="100%" />
      <Skeleton height="14px" width="90%" />
      <Skeleton height="14px" width="70%" />
    </VStack>
    
    <HStack mt={4} spacing={2}>
      <Skeleton height="24px" width="60px" borderRadius="full" />
      <Skeleton height="24px" width="50px" borderRadius="full" />
      <Skeleton height="24px" width="70px" borderRadius="full" />
    </HStack>
  </Box>
));

CardSkeleton.displayName = 'CardSkeleton';

/**
 * LoadingState Component
 * 
 * Displays loading skeletons for different content types.
 */
export const LoadingState = memo<LoadingStateProps>(({
  type = 'card',
  count = 6,
}) => {
  if (type === 'card') {
    return (
      <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
        {Array.from({ length: count }).map((_, index) => (
          <CardSkeleton key={index} />
        ))}
      </SimpleGrid>
    );
  }

  // Default to card type
  return (
    <VStack spacing={4} align="stretch">
      {Array.from({ length: count }).map((_, index) => (
        <Skeleton key={index} height="100px" borderRadius="xl" />
      ))}
    </VStack>
  );
});

LoadingState.displayName = 'LoadingState';
