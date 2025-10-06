/**
 * Companies Page
 * 
 * Main page for browsing and filtering companies.
 */

import { useCallback } from 'react';
import { Box, VStack } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { PageContainer } from '~/components/layout/PageContainer';
import { PageHeader } from '~/components/layout/PageHeader';
import { FilterBar } from './components/FilterBar';
import { Toolbar } from './components/Toolbar';
import { CompanyList } from './components/CompanyList';
import { InfiniteScroll } from './components/InfiniteScroll';
import { useCompanies } from '~/lib/hooks/useCompanies';
import { useFilters } from '~/lib/hooks/useFilters';
import { useSort } from '~/lib/hooks/useSort';
import { useFilterPresets } from '~/lib/hooks/useFilterPresets';

const MotionBox = motion.create(Box);

/**
 * Companies Page Component
 * 
 * Main page that combines all features:
 * - Filter system with presets
 * - Sorting
 * - Pagination/infinite scroll
 * - Company grid display
 */
export default function CompaniesPage() {
  // State management hooks
  const { filters, setFilter, updateFilters, removeFilter, resetFilters, replaceFilters } = useFilters();
  const { sort, updateSort } = useSort();
  
  // Filter presets
  const {
    presets,
    addPreset,
    removePreset,
    applyPreset,
    maxPresets,
  } = useFilterPresets();

  // Fetch companies with infinite query
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useCompanies({
    filters,
    sort,
    limit: 20,
  });

  // Flatten all pages into a single array
  const companies = data?.pages.flatMap((page) => page.data) ?? [];
  const totalCount = data?.pages[0]?.meta.total ?? 0;

  // Handle filter change
  const handleFilterChange = useCallback(
    (key: keyof typeof filters, value: any) => {
      setFilter(key, value);
    },
    [setFilter]
  );

  // Handle filter removal
  const handleRemoveFilter = useCallback(
    (key: keyof typeof filters, value?: any) => {
      if (value !== undefined) {
        // Partial removal (for arrays)
        setFilter(key, value);
      } else {
        // Complete removal
        removeFilter(key);
      }
    },
    [setFilter, removeFilter]
  );

  // Handle clear all filters
  const handleClearAll = useCallback(() => {
    resetFilters();
  }, [resetFilters]);

  // Handle save preset
  const handleSavePreset = useCallback(() => {
    addPreset(filters);
  }, [addPreset, filters]);

  // Handle apply preset
  const handleApplyPreset = useCallback(
    (id: string) => {
      const presetFilters = applyPreset(id);
      if (presetFilters) {
        // Replace all filters with preset (not merge)
        replaceFilters(presetFilters);
      }
    },
    [applyPreset, replaceFilters]
  );

  // Handle delete preset
  const handleDeletePreset = useCallback(
    (id: string) => {
      removePreset(id);
    },
    [removePreset]
  );

  // Handle load more (for infinite scroll)
  const handleLoadMore = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  return (
    <Box
      minH="100vh"
      bg="gray.50"
      bgImage="url(/bg.png)"
      bgSize="cover"
      bgPosition="center"
      bgAttachment="fixed"
      pos="relative"
      _before={{
        content: '""',
        pos: 'absolute',
        inset: 0,
        bgGradient: 'linear(to-b, rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.98))',
        zIndex: 0,
      }}
    >
      <PageContainer size="xl" pos="relative" zIndex={1}>
        <MotionBox
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <VStack align="stretch" spacing={6}>
            {/* Page Header */}
            <PageHeader
              title="Company Directory"
              description="Discover and explore companies with powerful filtering and search"
            />

            {/* Filter Bar */}
            <FilterBar
              filters={filters}
              onFilterChange={handleFilterChange}
              onUpdateFilters={updateFilters}
              onRemoveFilter={handleRemoveFilter}
              onClearAll={handleClearAll}
              resultCount={companies.length}
              isLoading={isLoading}
              presets={presets}
              onApplyPreset={handleApplyPreset}
              onSavePreset={handleSavePreset}
              onDeletePreset={handleDeletePreset}
              maxPresets={maxPresets}
            />

            {/* Toolbar */}
            <Toolbar
              resultCount={companies.length}
              totalCount={totalCount}
              sort={sort}
              onSortChange={updateSort}
              isLoading={isLoading}
            />

            {/* Company List */}
            <CompanyList
              companies={companies}
              isLoading={isLoading}
              isError={isError}
              error={error}
              onRetry={refetch}
            />

            {/* Infinite Scroll */}
            {!isError && companies.length > 0 && (
              <InfiniteScroll
                hasMore={hasNextPage ?? false}
                isLoading={isFetchingNextPage}
                onLoadMore={handleLoadMore}
                autoLoad={true}
              />
            )}
          </VStack>
        </MotionBox>
      </PageContainer>
    </Box>
  );
}
