/**
 * Tests for Helper Utilities
 */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import {
  debounce,
  throttle,
  buildQueryString,
  parseQueryString,
  deepClone,
  isEqual,
  getNestedValue,
  generateId,
  sleep,
  groupBy,
} from '../helpers';

describe('debounce', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should delay function execution', () => {
    const fn = vi.fn();
    const debouncedFn = debounce(fn, 300);

    debouncedFn();
    expect(fn).not.toHaveBeenCalled();

    vi.advanceTimersByTime(300);
    expect(fn).toHaveBeenCalledOnce();
  });

  it('should cancel previous calls', () => {
    const fn = vi.fn();
    const debouncedFn = debounce(fn, 300);

    debouncedFn();
    debouncedFn();
    debouncedFn();

    vi.advanceTimersByTime(300);
    expect(fn).toHaveBeenCalledOnce();
  });

  it('should pass arguments correctly', () => {
    const fn = vi.fn();
    const debouncedFn = debounce(fn, 300);

    debouncedFn('arg1', 'arg2');
    vi.advanceTimersByTime(300);

    expect(fn).toHaveBeenCalledWith('arg1', 'arg2');
  });
});

describe('throttle', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should execute function immediately', () => {
    const fn = vi.fn();
    const throttledFn = throttle(fn, 300);

    throttledFn();
    expect(fn).toHaveBeenCalledOnce();
  });

  it('should ignore calls within throttle period', () => {
    const fn = vi.fn();
    const throttledFn = throttle(fn, 300);

    throttledFn();
    throttledFn();
    throttledFn();

    expect(fn).toHaveBeenCalledOnce();
  });

  it('should allow calls after throttle period', () => {
    const fn = vi.fn();
    const throttledFn = throttle(fn, 300);

    throttledFn();
    vi.advanceTimersByTime(300);
    throttledFn();

    expect(fn).toHaveBeenCalledTimes(2);
  });
});

describe('buildQueryString', () => {
  it('should build query string from object', () => {
    const params = { name: 'test', page: 1 };
    expect(buildQueryString(params)).toBe('name=test&page=1');
  });

  it('should handle array values', () => {
    const params = { tags: ['a', 'b', 'c'] };
    expect(buildQueryString(params)).toBe('tags=a&tags=b&tags=c');
  });

  it('should skip null, undefined, and empty values', () => {
    const params = { name: 'test', empty: '', nil: null, undef: undefined };
    expect(buildQueryString(params)).toBe('name=test');
  });

  it('should handle empty object', () => {
    expect(buildQueryString({})).toBe('');
  });
});

describe('parseQueryString', () => {
  it('should parse query string to object', () => {
    const result = parseQueryString('name=test&page=1');
    expect(result).toEqual({ name: 'test', page: '1' });
  });

  it('should handle multiple values for same key', () => {
    const result = parseQueryString('tags=a&tags=b&tags=c');
    expect(result).toEqual({ tags: ['a', 'b', 'c'] });
  });

  it('should handle empty string', () => {
    const result = parseQueryString('');
    expect(result).toEqual({});
  });
});

describe('deepClone', () => {
  it('should clone objects', () => {
    const obj = { a: 1, b: { c: 2 } };
    const cloned = deepClone(obj);

    expect(cloned).toEqual(obj);
    expect(cloned).not.toBe(obj);
    expect(cloned.b).not.toBe(obj.b);
  });

  it('should clone arrays', () => {
    const arr = [1, 2, { a: 3 }];
    const cloned = deepClone(arr);

    expect(cloned).toEqual(arr);
    expect(cloned).not.toBe(arr);
    expect(cloned[2]).not.toBe(arr[2]);
  });

  it('should clone dates', () => {
    const date = new Date('2024-01-15');
    const cloned = deepClone(date);

    expect(cloned).toEqual(date);
    expect(cloned).not.toBe(date);
  });

  it('should handle primitives', () => {
    expect(deepClone(5)).toBe(5);
    expect(deepClone('test')).toBe('test');
    expect(deepClone(null)).toBe(null);
  });
});

describe('isEqual', () => {
  it('should compare primitives', () => {
    expect(isEqual(5, 5)).toBe(true);
    expect(isEqual('test', 'test')).toBe(true);
    expect(isEqual(5, 10)).toBe(false);
  });

  it('should compare objects shallowly', () => {
    expect(isEqual({ a: 1, b: 2 }, { a: 1, b: 2 })).toBe(true);
    expect(isEqual({ a: 1 }, { a: 2 })).toBe(false);
    expect(isEqual({ a: 1 }, { a: 1, b: 2 })).toBe(false);
  });

  it('should handle null and undefined', () => {
    expect(isEqual(null, null)).toBe(true);
    expect(isEqual(null, undefined)).toBe(false);
  });

  it('should handle same reference', () => {
    const obj = { a: 1 };
    expect(isEqual(obj, obj)).toBe(true);
  });
});

describe('getNestedValue', () => {
  it('should get nested values', () => {
    const obj = { user: { profile: { name: 'John' } } };
    expect(getNestedValue(obj, 'user.profile.name')).toBe('John');
  });

  it('should return default value for missing paths', () => {
    const obj = { user: { name: 'John' } };
    expect(getNestedValue(obj, 'user.profile.name', 'default')).toBe('default');
  });

  it('should handle null and undefined in path', () => {
    const obj = { user: null };
    expect(getNestedValue(obj, 'user.profile.name', 'default')).toBe('default');
  });
});

describe('generateId', () => {
  it('should generate unique IDs', () => {
    const id1 = generateId();
    const id2 = generateId();

    expect(id1).toBeTruthy();
    expect(id2).toBeTruthy();
    expect(id1).not.toBe(id2);
  });

  it('should generate string IDs', () => {
    const id = generateId();
    expect(typeof id).toBe('string');
    expect(id.length).toBeGreaterThan(0);
  });
});

describe('sleep', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should delay for specified time', async () => {
    const promise = sleep(1000);
    
    let resolved = false;
    promise.then(() => { resolved = true; });

    expect(resolved).toBe(false);

    vi.advanceTimersByTime(1000);
    await promise;

    expect(resolved).toBe(true);
  });
});

describe('groupBy', () => {
  it('should group array by key', () => {
    const items = [
      { type: 'a', val: 1 },
      { type: 'a', val: 2 },
      { type: 'b', val: 3 },
    ];

    const grouped = groupBy(items, 'type');

    expect(grouped).toEqual({
      a: [
        { type: 'a', val: 1 },
        { type: 'a', val: 2 },
      ],
      b: [{ type: 'b', val: 3 }],
    });
  });

  it('should handle empty array', () => {
    expect(groupBy([], 'type')).toEqual({});
  });

  it('should handle single item', () => {
    const items = [{ type: 'a', val: 1 }];
    const grouped = groupBy(items, 'type');

    expect(grouped).toEqual({
      a: [{ type: 'a', val: 1 }],
    });
  });
});
