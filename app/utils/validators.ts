/**
 * Validation Utilities
 * 
 * Common validation functions for user input and data.
 */

/**
 * Validate if a string is a valid domain
 * 
 * @param domain - The domain to validate
 * @returns true if valid, false otherwise
 * 
 * @example
 * isValidDomain('google.com') // true
 * isValidDomain('not a domain') // false
 */
export function isValidDomain(domain: string | null | undefined): boolean {
  if (!domain) {
    return false;
  }

  // Simple domain validation regex
  const domainRegex = /^(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/;
  return domainRegex.test(domain);
}

/**
 * Validate if a number is within a valid range
 * 
 * @param value - The value to validate
 * @param min - Minimum value (inclusive)
 * @param max - Maximum value (inclusive)
 * @returns true if valid, false otherwise
 * 
 * @example
 * isValidAmount(50, 0, 100) // true
 * isValidAmount(150, 0, 100) // false
 */
export function isValidAmount(
  value: number | null | undefined,
  min: number = 0,
  max: number = Infinity
): boolean {
  if (value === null || value === undefined || isNaN(value)) {
    return false;
  }

  return value >= min && value <= max;
}

/**
 * Sanitize user input to prevent XSS
 * 
 * @param input - The input to sanitize
 * @returns Sanitized string
 * 
 * @example
 * sanitizeInput('<script>alert("xss")</script>') // 'alert("xss")'
 */
export function sanitizeInput(input: string | null | undefined): string {
  if (!input) {
    return '';
  }

  // Remove HTML tags
  const withoutTags = input.replace(/<[^>]*>/g, '');
  
  // Encode special characters
  return withoutTags
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
}

/**
 * Validate email address
 * 
 * @param email - The email to validate
 * @returns true if valid, false otherwise
 * 
 * @example
 * isValidEmail('user@example.com') // true
 * isValidEmail('invalid') // false
 */
export function isValidEmail(email: string | null | undefined): boolean {
  if (!email) {
    return false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate URL
 * 
 * @param url - The URL to validate
 * @returns true if valid, false otherwise
 * 
 * @example
 * isValidUrl('https://example.com') // true
 * isValidUrl('not a url') // false
 */
export function isValidUrl(url: string | null | undefined): boolean {
  if (!url) {
    return false;
  }

  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

/**
 * Validate date string
 * 
 * @param date - The date string to validate
 * @returns true if valid, false otherwise
 * 
 * @example
 * isValidDate('2024-01-15') // true
 * isValidDate('invalid') // false
 */
export function isValidDate(date: string | null | undefined): boolean {
  if (!date) {
    return false;
  }

  const dateObj = new Date(date);
  return !isNaN(dateObj.getTime());
}
