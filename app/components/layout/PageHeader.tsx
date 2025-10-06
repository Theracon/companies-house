/**
 * PageHeader Component
 *
 * Page header with title, description, and optional actions.
 */

import { Box, Heading, Text, HStack, VStack } from "@chakra-ui/react";
import { memo } from "react";
import type { ReactNode } from "react";

export interface PageHeaderProps {
  /** Page title */
  title: string;
  /** Page description */
  description?: string;
  /** Action buttons */
  actions?: ReactNode;
  /** Show divider below header */
  divider?: boolean;
}

/**
 * PageHeader Component
 *
 * Displays page title, description, and action buttons.
 */
export const PageHeader = memo<PageHeaderProps>(
  ({ title, description, actions, divider = true }) => {
    return (
      <Box
        mb={divider ? 8 : 6}
        pb={divider ? 6 : 0}
        borderBottomWidth={divider ? 1 : 0}
        borderColor="gray.100"
      >
        <HStack justify="space-between" align="start" spacing={4}>
          <VStack align="start" spacing={2} flex={1}>
            <Heading size="lg" fontWeight="semibold">
              {title}
            </Heading>

            {description && (
              <Text fontSize="md" color="gray.500">
                {description}
              </Text>
            )}
          </VStack>

          {actions && <Box>{actions}</Box>}
        </HStack>
      </Box>
    );
  }
);

PageHeader.displayName = "PageHeader";
