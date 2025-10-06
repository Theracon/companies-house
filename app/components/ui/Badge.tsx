/**
 * Badge Component
 *
 * Custom badge component with color coding for different types.
 */

import { Tag } from "@chakra-ui/react";
import type { TagProps } from "@chakra-ui/react";
import { memo } from "react";

export interface BadgeProps extends Omit<TagProps, "colorScheme"> {
  /** Badge type determines the color */
  type?: "success" | "warning" | "error" | "info" | "neutral" | "brand";
  /** Badge variant */
  variant?: "solid" | "subtle" | "outline";
}

/**
 * Badge Component
 *
 * Displays a badge with predefined color schemes.
 */
export const Badge = memo<BadgeProps>(
  ({ type = "neutral", variant = "subtle", children, ...props }) => {
    // Color scheme mapping
    const colorSchemeMap = {
      success: "green",
      warning: "yellow",
      error: "red",
      info: "blue",
      neutral: "gray",
      brand: "brand",
    };

    return (
      <Tag
        size="sm"
        colorScheme={colorSchemeMap[type]}
        variant={variant}
        borderRadius="full"
        {...props}
      >
        {children}
      </Tag>
    );
  }
);

Badge.displayName = "Badge";
