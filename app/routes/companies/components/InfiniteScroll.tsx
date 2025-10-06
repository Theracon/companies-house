/**
 * InfiniteScroll Component
 * 
 * Infinite scroll with intersection observer and "Load More" fallback.
 */

import { memo, useRef, useEffect } from 'react';
import { Box, Button, VStack, Spinner, Text } from '@chakra-ui/react';
import { HiArrowUp } from 'react-icons/hi';

export interface InfiniteScrollProps {
  /** Whether there are more items to load */
  hasMore: boolean;
  /** Whether currently loading */
  isLoading: boolean;
  /** Load more handler */
  onLoadMore: () => void;
  /** Auto-load on scroll (true) or manual button (false) */
  autoLoad?: boolean;
}

/**
 * InfiniteScroll Component
 * 
 * Provides infinite scroll functionality with:
 * - Intersection Observer for auto-loading
 * - Manual "Load More" button fallback
 * - "Back to Top" button when scrolled
 * - Loading indicator
 */
export const InfiniteScroll = memo<InfiniteScrollProps>(({
  hasMore,
  isLoading,
  onLoadMore,
  autoLoad = true,
}) => {
  const observerTarget = useRef<HTMLDivElement>(null);
  const scrollButtonRef = useRef<HTMLButtonElement>(null);

  // Intersection Observer for auto-loading
  useEffect(() => {
    if (!autoLoad || !hasMore || isLoading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          onLoadMore();
        }
      },
      { threshold: 0.1 }
    );

    const target = observerTarget.current;
    if (target) {
      observer.observe(target);
    }

    return () => {
      if (target) {
        observer.unobserve(target);
      }
    };
  }, [autoLoad, hasMore, isLoading, onLoadMore]);

  // Scroll to top handler
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Show/hide scroll to top button based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      if (scrollButtonRef.current) {
        const shouldShow = window.scrollY > 500;
        scrollButtonRef.current.style.display = shouldShow ? 'flex' : 'none';
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Observer target for intersection observer */}
      {autoLoad && hasMore && (
        <Box ref={observerTarget} h="1px" w="full" />
      )}

      {/* Loading state */}
      {isLoading && (
        <VStack py={8} spacing={3}>
          <Spinner size="lg" color="brand.500" thickness="3px" />
          <Text fontSize="sm" color="gray.500">
            Loading more companies...
          </Text>
        </VStack>
      )}

      {/* Manual "Load More" button (shown if autoLoad is false) */}
      {!autoLoad && hasMore && !isLoading && (
        <VStack py={8}>
          <Button
            size="lg"
            colorScheme="brand"
            onClick={onLoadMore}
            px={8}
          >
            Load More Companies
          </Button>
        </VStack>
      )}

      {/* End message */}
      {!hasMore && (
        <VStack py={8} spacing={2}>
          <Text fontSize="sm" color="gray.500">
            You've reached the end of the list
          </Text>
        </VStack>
      )}

      {/* Back to Top button (fixed position) */}
      <Button
        ref={scrollButtonRef}
        position="fixed"
        bottom={8}
        right={8}
        colorScheme="brand"
        borderRadius="full"
        boxShadow="lg"
        leftIcon={<HiArrowUp />}
        onClick={scrollToTop}
        display="none"
        zIndex={10}
      >
        Back to Top
      </Button>
    </>
  );
});

InfiniteScroll.displayName = 'InfiniteScroll';
