/**
 * CompanyList Component
 * 
 * Displays a grid of company cards with loading, empty, and error states.
 * Optimized with memoization and stagger animation.
 */

import { memo, useMemo } from 'react';
import { SimpleGrid } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { CompanyCard } from './CompanyCard';
import { LoadingState } from '~/components/ui/LoadingState';
import { EmptyState } from '~/components/ui/EmptyState';
import { ErrorState } from '~/components/ui/ErrorState';
import type { CompanyDTO } from '~/lib/types/company';
import { HiOfficeBuilding } from 'react-icons/hi';

export interface CompanyListProps {
  companies: CompanyDTO[];
  isLoading?: boolean;
  isError?: boolean;
  error?: Error | null;
  onRetry?: () => void;
}

const MotionSimpleGrid = motion.create(SimpleGrid);

/**
 * Container variants for stagger animation
 */
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

/**
 * Item variants for entrance animation
 */
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: 'easeOut',
    },
  },
};

/**
 * CompanyList Component
 * 
 * Displays a responsive grid of company cards with:
 * - Loading state (skeletons)
 * - Empty state
 * - Error state
 * - Stagger animation on load
 * - Responsive columns (1-3)
 */
export const CompanyList = memo<CompanyListProps>(({
  companies,
  isLoading = false,
  isError = false,
  error = null,
  onRetry,
}) => {
  // Memoize company IDs for key stability
  const companyKeys = useMemo(
    () => companies.map((c) => c.id),
    [companies]
  );

  // Loading state
  if (isLoading) {
    return <LoadingState type="card" count={6} />;
  }

  // Error state
  if (isError) {
    return (
      <ErrorState
        title="Failed to load companies"
        message={error?.message || 'An error occurred while loading companies.'}
        onRetry={onRetry}
      />
    );
  }

  // Empty state
  if (companies.length === 0) {
    return (
      <EmptyState
        icon={<HiOfficeBuilding />}
        title="No companies found"
        description="Try adjusting your filters or search query to find more companies."
      />
    );
  }

  // Company grid
  return (
    <MotionSimpleGrid
      columns={{ base: 1, md: 2, lg: 3 }}
      spacing={6}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {companies.map((company, index) => (
        <motion.div key={companyKeys[index]} variants={itemVariants}>
          <CompanyCard company={company} />
        </motion.div>
      ))}
    </MotionSimpleGrid>
  );
});

CompanyList.displayName = 'CompanyList';
