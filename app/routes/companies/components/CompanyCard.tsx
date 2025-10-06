/**
 * CompanyCard Component
 * 
 * Displays a single company with logo, details, and badges.
 * Optimized with memoization and lazy image loading.
 */

import { memo, useMemo, useState } from 'react';
import {
  Box,
  VStack,
  HStack,
  Heading,
  Text,
  Link,
  Image,
  Flex,
} from '@chakra-ui/react';
import { HiExternalLink } from 'react-icons/hi';
import { Card } from '~/components/ui/Card';
import { Badge } from '~/components/ui/Badge';
import type { CompanyDTO } from '~/lib/types/company';
import {
  formatCurrency,
  formatGrowthStage,
  formatCustomerFocus,
  truncateText,
  getRelativeTime,
} from '~/utils/formatters';

export interface CompanyCardProps {
  company: CompanyDTO;
}

/**
 * CompanyCard Component
 * 
 * Displays a company card with:
 * - Company logo (lazy loaded)
 * - Name, domain, description
 * - Rank badge
 * - Growth stage, customer focus, funding info
 * - Hover effects
 */
export const CompanyCard = memo<CompanyCardProps>(({ company }) => {
  const [imageError, setImageError] = useState(false);

  // Memoize logo URL
  const logoUrl = useMemo(
    () => `https://app.tryspecter.com/logo?domain=${company.domain}`,
    [company.domain]
  );

  // Memoize formatted values
  const formattedFunding = useMemo(
    () => formatCurrency(company.last_funding_amount, { compact: true }),
    [company.last_funding_amount]
  );

  const formattedDate = useMemo(
    () => getRelativeTime(company.createdAt),
    [company.createdAt]
  );

  const truncatedDescription = useMemo(
    () => truncateText(company.description, 150),
    [company.description]
  );

  return (
    <Card hoverable variant="default" p={6} h="full">
      <VStack align="start" spacing={4} h="full">
        {/* Logo and Rank */}
        <HStack spacing={4} w="full">
          <Box
            flexShrink={0}
            w="48px"
            h="48px"
            borderRadius="lg"
            overflow="hidden"
            bg="gray.50"
            borderWidth={1}
            borderColor="gray.100"
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            {!imageError ? (
              <Image
                src={logoUrl}
                alt={`${company.name} logo`}
                w="full"
                h="full"
                objectFit="cover"
                loading="lazy"
                onError={() => setImageError(true)}
              />
            ) : (
              <Text fontSize="2xl" fontWeight="bold" color="gray.300">
                {company.name.charAt(0).toUpperCase()}
              </Text>
            )}
          </Box>

          <VStack align="start" flex={1} spacing={0}>
            <Heading size="sm" fontWeight="semibold" noOfLines={1}>
              {company.name}
            </Heading>
            
            <Link
              href={`https://${company.domain}`}
              isExternal
              fontSize="sm"
              color="brand.500"
              display="flex"
              alignItems="center"
              gap={1}
              _hover={{ textDecoration: 'underline' }}
            >
              {company.domain}
              <Box as={HiExternalLink} fontSize="xs" />
            </Link>
          </VStack>

          <Badge type="info" variant="solid">
            #{company.rank}
          </Badge>
        </HStack>

        {/* Description */}
        <Text fontSize="sm" color="gray.600" flex={1} noOfLines={3}>
          {truncatedDescription}
        </Text>

        {/* Badges */}
        <Flex flexWrap="wrap" gap={2} w="full">
          {company.growth_stage && (
            <Badge type="success" variant="subtle">
              {formatGrowthStage(company.growth_stage)}
            </Badge>
          )}

          {company.customer_focus && (
            <Badge type="brand" variant="subtle">
              {formatCustomerFocus(company.customer_focus)}
            </Badge>
          )}

          {company.last_funding_type && (
            <Badge type="neutral" variant="subtle">
              {company.last_funding_type}
            </Badge>
          )}
        </Flex>

        {/* Footer */}
        <HStack
          pt={2}
          borderTopWidth={1}
          borderColor="gray.100"
          w="full"
          justify="space-between"
          fontSize="xs"
          color="gray.500"
        >
          <Text>
            {company.last_funding_amount
              ? `Funding: ${formattedFunding}`
              : 'No funding data'}
          </Text>
          
          {company.createdAt && (
            <Text>Added {formattedDate}</Text>
          )}
        </HStack>
      </VStack>
    </Card>
  );
}, (prevProps, nextProps) => {
  // Custom comparison to prevent unnecessary re-renders
  return prevProps.company.id === nextProps.company.id;
});

CompanyCard.displayName = 'CompanyCard';
