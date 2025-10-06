/**
 * Card Component
 *
 * Flexible card component with hover effects and variants.
 */

import { Box } from "@chakra-ui/react";
import type { BoxProps } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { memo } from "react";

export interface CardProps extends BoxProps {
  /** Card variant */
  variant?: "default" | "outlined" | "elevated";
  /** Enable hover effect */
  hoverable?: boolean;
  /** Enable press effect */
  pressable?: boolean;
}

const MotionBox = motion(Box);

/**
 * Card Component
 *
 * A flexible card component that can be used for various content types.
 */
export const Card = memo<CardProps>(
  ({
    variant = "default",
    hoverable = false,
    pressable = false,
    children,
    ...props
  }) => {
    // Variant styles
    const variantStyles = {
      default: {
        bg: "white",
        borderWidth: 1,
        borderColor: "gray.100",
        shadow: "card",
      },
      outlined: {
        bg: "white",
        borderWidth: 1,
        borderColor: "gray.200",
      },
      elevated: {
        bg: "white",
        shadow: "lg",
      },
    };

    return (
      <MotionBox
        borderRadius="xl"
        overflow="hidden"
        // @ts-expect-error - Framer Motion and Chakra UI have type conflicts
        transition={{ duration: 0.2 }}
        whileHover={
          hoverable
            ? { y: -4, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.07)" }
            : undefined
        }
        whileTap={pressable ? { scale: 0.98 } : undefined}
        {...variantStyles[variant]}
        {...props}
      >
        {children}
      </MotionBox>
    );
  }
);

Card.displayName = "Card";
