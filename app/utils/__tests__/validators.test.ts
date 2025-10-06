/**
 * Tests for Validator Utilities
 */

import { describe, it, expect } from 'vitest';
import {
  isValidDomain,
  isValidAmount,
  sanitizeInput,
  isValidEmail,
  isValidUrl,
  isValidDate,
} from '../validators';

describe('isValidDomain', () => {
  it('should validate correct domains', () => {
    expect(isValidDomain('google.com')).toBe(true);
    expect(isValidDomain('subdomain.example.com')).toBe(true);
    expect(isValidDomain('my-domain.co.uk')).toBe(true);
  });

  it('should reject invalid domains', () => {
    expect(isValidDomain('not a domain')).toBe(false);
    expect(isValidDomain('invalid')).toBe(false);
    expect(isValidDomain('https://google.com')).toBe(false);
  });

  it('should handle null and undefined', () => {
    expect(isValidDomain(null)).toBe(false);
    expect(isValidDomain(undefined)).toBe(false);
  });

  it('should handle empty string', () => {
    expect(isValidDomain('')).toBe(false);
  });
});

describe('isValidAmount', () => {
  it('should validate amounts within range', () => {
    expect(isValidAmount(50, 0, 100)).toBe(true);
    expect(isValidAmount(0, 0, 100)).toBe(true);
    expect(isValidAmount(100, 0, 100)).toBe(true);
  });

  it('should reject amounts outside range', () => {
    expect(isValidAmount(150, 0, 100)).toBe(false);
    expect(isValidAmount(-1, 0, 100)).toBe(false);
  });

  it('should handle null and undefined', () => {
    expect(isValidAmount(null)).toBe(false);
    expect(isValidAmount(undefined)).toBe(false);
  });

  it('should handle NaN', () => {
    expect(isValidAmount(NaN)).toBe(false);
  });

  it('should use default range when not specified', () => {
    expect(isValidAmount(100)).toBe(true);
    expect(isValidAmount(-1)).toBe(false);
  });
});

describe('sanitizeInput', () => {
  it('should remove HTML tags', () => {
    expect(sanitizeInput('<script>alert("xss")</script>')).toBe('alert(&quot;xss&quot;)');
    expect(sanitizeInput('<div>Hello</div>')).toBe('Hello');
  });

  it('should encode special characters', () => {
    expect(sanitizeInput('&')).toBe('&amp;');
    expect(sanitizeInput('<')).toBe('&lt;');
    expect(sanitizeInput('>')).toBe('&gt;');
    expect(sanitizeInput('"')).toBe('&quot;');
    expect(sanitizeInput("'")).toBe('&#x27;');
    expect(sanitizeInput('/')).toBe('&#x2F;');
  });

  it('should handle null and undefined', () => {
    expect(sanitizeInput(null)).toBe('');
    expect(sanitizeInput(undefined)).toBe('');
  });

  it('should preserve safe text', () => {
    expect(sanitizeInput('Hello World')).toBe('Hello World');
  });

  it('should handle complex XSS attempts', () => {
    const malicious = '<img src=x onerror="alert(1)">';
    const sanitized = sanitizeInput(malicious);
    expect(sanitized).not.toContain('<');
    expect(sanitized).not.toContain('>');
  });
});

describe('isValidEmail', () => {
  it('should validate correct emails', () => {
    expect(isValidEmail('user@example.com')).toBe(true);
    expect(isValidEmail('test.user@subdomain.example.com')).toBe(true);
    expect(isValidEmail('user+tag@example.com')).toBe(true);
  });

  it('should reject invalid emails', () => {
    expect(isValidEmail('invalid')).toBe(false);
    expect(isValidEmail('user@')).toBe(false);
    expect(isValidEmail('@example.com')).toBe(false);
    expect(isValidEmail('user @example.com')).toBe(false);
  });

  it('should handle null and undefined', () => {
    expect(isValidEmail(null)).toBe(false);
    expect(isValidEmail(undefined)).toBe(false);
  });

  it('should handle empty string', () => {
    expect(isValidEmail('')).toBe(false);
  });
});

describe('isValidUrl', () => {
  it('should validate correct URLs', () => {
    expect(isValidUrl('https://example.com')).toBe(true);
    expect(isValidUrl('http://example.com')).toBe(true);
    expect(isValidUrl('https://subdomain.example.com/path')).toBe(true);
  });

  it('should reject invalid URLs', () => {
    expect(isValidUrl('not a url')).toBe(false);
    expect(isValidUrl('example.com')).toBe(false);
  });

  it('should handle null and undefined', () => {
    expect(isValidUrl(null)).toBe(false);
    expect(isValidUrl(undefined)).toBe(false);
  });

  it('should handle empty string', () => {
    expect(isValidUrl('')).toBe(false);
  });
});

describe('isValidDate', () => {
  it('should validate correct date strings', () => {
    expect(isValidDate('2024-01-15')).toBe(true);
    expect(isValidDate('2024-12-31')).toBe(true);
    expect(isValidDate('2024-01-01T00:00:00Z')).toBe(true);
  });

  it('should reject invalid date strings', () => {
    expect(isValidDate('invalid')).toBe(false);
    expect(isValidDate('2024-13-01')).toBe(false);
  });

  it('should handle null and undefined', () => {
    expect(isValidDate(null)).toBe(false);
    expect(isValidDate(undefined)).toBe(false);
  });

  it('should handle empty string', () => {
    expect(isValidDate('')).toBe(false);
  });
});
