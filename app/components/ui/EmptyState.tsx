/**
 * EmptyState Component
 *
 * Component for displaying empty states with icon and message.
 */

import { VStack, Heading, Text, Box } from "@chakra-ui/react";
import { memo } from "react";
import type { ReactNode } from "react";

export interface EmptyStateProps {
  /** Icon to display */
  icon?: ReactNode;
  /** Title text */
  title: string;
  /** Description text */
  description?: string;
  /** Action button */
  action?: ReactNode;
}

/**
 * EmptyState Component
 *
 * Displays an empty state with optional icon, message, and action.
 */
export const EmptyState = memo<EmptyStateProps>(
  ({ icon, title, description, action }) => {
    return (
      <VStack spacing={4} py={16} px={8} textAlign="center" color="gray.500">
        {icon && (
          <Box fontSize="4xl" color="gray.300">
            {icon}
          </Box>
        )}

        <VStack spacing={2}>
          <Heading size="md" color="gray.700" fontWeight="semibold">
            {title}
          </Heading>

          {description && (
            <Text fontSize="sm" maxW="md">
              {description}
            </Text>
          )}
        </VStack>

        {action && <Box mt={4}>{action}</Box>}
      </VStack>
    );
  }
);

EmptyState.displayName = "EmptyState";
