/**
 * Helper Utilities
 * 
 * Common helper functions used throughout the application.
 */

/**
 * Debounce a function
 * 
 * Delays the execution of a function until after a specified wait time
 * has elapsed since the last time it was invoked.
 * 
 * @param func - The function to debounce
 * @param wait - The wait time in milliseconds
 * @returns Debounced function
 * 
 * @example
 * const debouncedSearch = debounce((query) => search(query), 300);
 * debouncedSearch('test'); // Will execute after 300ms
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout> | null = null;

  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null;
      func(...args);
    };

    if (timeout) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(later, wait);
  };
}

/**
 * Throttle a function
 * 
 * Ensures a function is only called once in a specified time period.
 * 
 * @param func - The function to throttle
 * @param limit - The time limit in milliseconds
 * @returns Throttled function
 * 
 * @example
 * const throttledScroll = throttle((e) => handleScroll(e), 100);
 * window.addEventListener('scroll', throttledScroll);
 */
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean = false;

  return function executedFunction(...args: Parameters<T>) {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
}

/**
 * Build a query string from an object
 * 
 * @param params - The parameters object
 * @returns Query string (without leading '?')
 * 
 * @example
 * buildQueryString({ name: 'test', page: 1 }) // "name=test&page=1"
 */
export function buildQueryString(params: Record<string, any>): string {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== null && value !== undefined && value !== '') {
      if (Array.isArray(value)) {
        // Handle array values (e.g., multiple filters)
        value.forEach((v) => searchParams.append(key, String(v)));
      } else {
        searchParams.append(key, String(value));
      }
    }
  });

  return searchParams.toString();
}

/**
 * Parse query string into an object
 * 
 * @param queryString - The query string to parse
 * @returns Parsed parameters object
 * 
 * @example
 * parseQueryString('name=test&page=1') // { name: 'test', page: '1' }
 */
export function parseQueryString(queryString: string): Record<string, string | string[]> {
  const params = new URLSearchParams(queryString);
  const result: Record<string, string | string[]> = {};

  params.forEach((value, key) => {
    if (result[key]) {
      // If key already exists, convert to array or append to array
      if (Array.isArray(result[key])) {
        (result[key] as string[]).push(value);
      } else {
        result[key] = [result[key] as string, value];
      }
    } else {
      result[key] = value;
    }
  });

  return result;
}

/**
 * Deep clone an object
 * 
 * @param obj - The object to clone
 * @returns Cloned object
 * 
 * @example
 * const cloned = deepClone({ a: 1, b: { c: 2 } });
 */
export function deepClone<T>(obj: T): T {
  if (obj === null || typeof obj !== 'object') {
    return obj;
  }

  if (obj instanceof Date) {
    return new Date(obj.getTime()) as T;
  }

  if (Array.isArray(obj)) {
    return obj.map((item) => deepClone(item)) as T;
  }

  const clonedObj = {} as T;
  Object.keys(obj).forEach((key) => {
    (clonedObj as any)[key] = deepClone((obj as any)[key]);
  });

  return clonedObj;
}

/**
 * Check if two objects are equal (shallow comparison)
 * 
 * @param obj1 - First object
 * @param obj2 - Second object
 * @returns true if equal, false otherwise
 * 
 * @example
 * isEqual({ a: 1 }, { a: 1 }) // true
 * isEqual({ a: 1 }, { a: 2 }) // false
 */
export function isEqual(obj1: any, obj2: any): boolean {
  if (obj1 === obj2) {
    return true;
  }

  if (typeof obj1 !== 'object' || typeof obj2 !== 'object' || obj1 === null || obj2 === null) {
    return false;
  }

  const keys1 = Object.keys(obj1);
  const keys2 = Object.keys(obj2);

  if (keys1.length !== keys2.length) {
    return false;
  }

  for (const key of keys1) {
    if (!keys2.includes(key) || obj1[key] !== obj2[key]) {
      return false;
    }
  }

  return true;
}

/**
 * Get a nested property from an object using dot notation
 * 
 * @param obj - The object
 * @param path - The path (e.g., 'user.profile.name')
 * @param defaultValue - Default value if path doesn't exist
 * @returns The value at the path or default value
 * 
 * @example
 * getNestedValue({ user: { name: 'John' } }, 'user.name') // 'John'
 */
export function getNestedValue<T = any>(
  obj: any,
  path: string,
  defaultValue?: T
): T | undefined {
  const keys = path.split('.');
  let value = obj;

  for (const key of keys) {
    if (value === null || value === undefined) {
      return defaultValue;
    }
    value = value[key];
  }

  return value !== undefined ? value : defaultValue;
}

/**
 * Generate a unique ID
 * 
 * @returns Unique ID string
 * 
 * @example
 * generateId() // "abc123def456"
 */
export function generateId(): string {
  return Math.random().toString(36).substring(2, 15) + 
         Math.random().toString(36).substring(2, 15);
}

/**
 * Delay execution for a specified time
 * 
 * @param ms - Milliseconds to delay
 * @returns Promise that resolves after the delay
 * 
 * @example
 * await sleep(1000); // Wait 1 second
 */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Group array of objects by a key
 * 
 * @param array - Array to group
 * @param key - Key to group by
 * @returns Grouped object
 * 
 * @example
 * groupBy([{ type: 'a', val: 1 }, { type: 'a', val: 2 }], 'type')
 * // { a: [{ type: 'a', val: 1 }, { type: 'a', val: 2 }] }
 */
export function groupBy<T extends Record<string, any>>(
  array: T[],
  key: keyof T
): Record<string, T[]> {
  return array.reduce((result, item) => {
    const group = String(item[key]);
    if (!result[group]) {
      result[group] = [];
    }
    result[group].push(item);
    return result;
  }, {} as Record<string, T[]>);
}
