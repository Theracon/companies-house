/**
 * Formatting Utilities
 *
 * Common formatting functions for displaying data to users.
 */

/**
 * Format a number as currency (USD)
 *
 * @param amount - The amount to format
 * @param options - Formatting options
 * @returns Formatted currency string
 *
 * @example
 * formatCurrency(1000000) // "$1,000,000"
 * formatCurrency(1500000, { compact: true }) // "$1.5M"
 */
export function formatCurrency(
  amount: number | null | undefined,
  options: { compact?: boolean; decimals?: number } = {}
): string {
  if (amount === null || amount === undefined) {
    return "N/A";
  }

  const { compact = false, decimals = 0 } = options;

  if (compact) {
    // Format large numbers compactly (e.g., 1.5M, 2.3B)
    const absAmount = Math.abs(amount);

    if (absAmount >= 1_000_000_000) {
      return `$${(amount / 1_000_000_000).toFixed(1)}B`;
    }
    if (absAmount >= 1_000_000) {
      return `$${(amount / 1_000_000).toFixed(1)}M`;
    }
    if (absAmount >= 1_000) {
      return `$${(amount / 1_000).toFixed(1)}K`;
    }
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
}

/**
 * Format a date to a readable string
 *
 * @param date - The date to format
 * @param options - Formatting options
 * @returns Formatted date string
 *
 * @example
 * formatDate('2024-01-15') // "Jan 15, 2024"
 * formatDate('2024-01-15', { format: 'long' }) // "January 15, 2024"
 */
export function formatDate(
  date: Date | string | null | undefined,
  options: { format?: "short" | "medium" | "long" } = {}
): string {
  if (!date) {
    return "N/A";
  }

  const dateObj = typeof date === "string" ? new Date(date) : date;

  if (isNaN(dateObj.getTime())) {
    return "Invalid Date";
  }

  const { format = "medium" } = options;

  switch (format) {
    case "short":
      return new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
      }).format(dateObj);

    case "long":
      return new Intl.DateTimeFormat("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }).format(dateObj);

    case "medium":
    default:
      return new Intl.DateTimeFormat("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }).format(dateObj);
  }
}

/**
 * Format a number with thousand separators
 *
 * @param num - The number to format
 * @param decimals - Number of decimal places
 * @returns Formatted number string
 *
 * @example
 * formatNumber(1000) // "1,000"
 * formatNumber(1234.567, 2) // "1,234.57"
 */
export function formatNumber(
  num: number | null | undefined,
  decimals: number = 0
): string {
  if (num === null || num === undefined) {
    return "N/A";
  }

  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    minimumIntegerDigits: 1,
    useGrouping: true,
  }).format(num);
}

/**
 * Truncate text to a maximum length
 *
 * @param text - The text to truncate
 * @param maxLength - Maximum length
 * @param suffix - Suffix to append (default: '...')
 * @returns Truncated text
 *
 * @example
 * truncateText('This is a long text', 10) // "This is a..."
 */
export function truncateText(
  text: string | null | undefined,
  maxLength: number,
  suffix: string = "..."
): string {
  if (!text) {
    return "";
  }

  if (text.length <= maxLength) {
    return text;
  }

  return text.slice(0, maxLength - suffix.length) + suffix;
}

/**
 * Format growth stage for display
 *
 * @param stage - The growth stage
 * @returns Formatted stage string
 *
 * @example
 * formatGrowthStage('seed') // "Seed"
 * formatGrowthStage('series_a') // "Series A"
 */
export function formatGrowthStage(stage: string | null | undefined): string {
  if (!stage) {
    return "N/A";
  }

  const stageMap: Record<string, string> = {
    seed: "Seed",
    early: "Early",
    growing: "Growing",
    late: "Late",
    exit: "Exit",
  };

  return stageMap[stage] || stage.charAt(0).toUpperCase() + stage.slice(1);
}

/**
 * Format customer focus for display
 *
 * @param focus - The customer focus
 * @returns Formatted focus string
 *
 * @example
 * formatCustomerFocus('b2b') // "B2B"
 * formatCustomerFocus('b2b_b2c') // "B2B & B2C"
 */
export function formatCustomerFocus(focus: string | null | undefined): string {
  if (!focus) {
    return "N/A";
  }

  const focusMap: Record<string, string> = {
    b2b: "B2B",
    b2c: "B2C",
    b2b_b2c: "B2B & B2C",
    b2c_b2b: "B2C & B2B",
  };

  return focusMap[focus] || focus.toUpperCase();
}

/**
 * Get relative time string (e.g., "2 days ago")
 *
 * @param date - The date to compare
 * @returns Relative time string
 *
 * @example
 * getRelativeTime(new Date(Date.now() - 86400000)) // "1 day ago"
 */
export function getRelativeTime(
  date: Date | string | null | undefined
): string {
  if (!date) {
    return "N/A";
  }

  const dateObj = typeof date === "string" ? new Date(date) : date;

  if (isNaN(dateObj.getTime())) {
    return "Invalid Date";
  }

  const now = new Date();
  const diffMs = now.getTime() - dateObj.getTime();
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);
  const diffMonths = Math.floor(diffDays / 30);
  const diffYears = Math.floor(diffDays / 365);

  if (diffYears > 0) {
    return `${diffYears} year${diffYears > 1 ? "s" : ""} ago`;
  }
  if (diffMonths > 0) {
    return `${diffMonths} month${diffMonths > 1 ? "s" : ""} ago`;
  }
  if (diffDays > 0) {
    return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`;
  }
  if (diffHours > 0) {
    return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;
  }
  if (diffMins > 0) {
    return `${diffMins} minute${diffMins > 1 ? "s" : ""} ago`;
  }

  return "Just now";
}
