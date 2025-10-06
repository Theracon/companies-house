/**
 * PageContainer Component
 *
 * Main container for page content with consistent padding and max-width.
 */

import { Container } from "@chakra-ui/react";
import type { ContainerProps } from "@chakra-ui/react";
import { memo } from "react";

export interface PageContainerProps extends ContainerProps {
  /** Container size */
  size?: "sm" | "md" | "lg" | "xl" | "full";
}

/**
 * PageContainer Component
 *
 * Wrapper for page content with responsive max-width.
 */
export const PageContainer = memo<PageContainerProps>(
  ({ size = "xl", children, ...props }) => {
    const maxWidthMap = {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      full: "100%",
    };

    return (
      <Container
        maxW={maxWidthMap[size]}
        px={{ base: 4, md: 6, lg: 8 }}
        py={{ base: 6, md: 8 }}
        {...props}
      >
        {children}
      </Container>
    );
  }
);

PageContainer.displayName = "PageContainer";
