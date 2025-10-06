/**
 * Tests for Formatter Utilities
 */

import { describe, it, expect } from 'vitest';
import {
  formatCurrency,
  formatDate,
  formatNumber,
  truncateText,
  formatGrowthStage,
  formatCustomerFocus,
  getRelativeTime,
} from '../formatters';

describe('formatCurrency', () => {
  it('should format standard currency amounts', () => {
    expect(formatCurrency(1000)).toBe('$1,000');
    expect(formatCurrency(1234567)).toBe('$1,234,567');
  });

  it('should format compact currency amounts', () => {
    expect(formatCurrency(1500000, { compact: true })).toBe('$1.5M');
    expect(formatCurrency(2300000000, { compact: true })).toBe('$2.3B');
    expect(formatCurrency(500, { compact: true })).toBe('$500');
  });

  it('should handle null and undefined values', () => {
    expect(formatCurrency(null)).toBe('N/A');
    expect(formatCurrency(undefined)).toBe('N/A');
  });

  it('should respect decimal places option', () => {
    expect(formatCurrency(1234.56, { decimals: 2 })).toBe('$1,234.56');
    expect(formatCurrency(1000, { decimals: 0 })).toBe('$1,000');
  });

  it('should handle negative numbers', () => {
    expect(formatCurrency(-1000)).toBe('-$1,000');
    expect(formatCurrency(-1500000, { compact: true })).toBe('$-1.5M');
  });
});

describe('formatDate', () => {
  it('should format dates in medium format by default', () => {
    const date = new Date('2024-01-15');
    const formatted = formatDate(date);
    expect(formatted).toMatch(/Jan.*15.*2024/);
  });

  it('should format dates in short format', () => {
    const date = new Date('2024-01-15');
    const formatted = formatDate(date, { format: 'short' });
    expect(formatted).toMatch(/Jan.*15/);
  });

  it('should format dates in long format', () => {
    const date = new Date('2024-01-15');
    const formatted = formatDate(date, { format: 'long' });
    expect(formatted).toMatch(/January.*15.*2024/);
  });

  it('should handle string dates', () => {
    const formatted = formatDate('2024-01-15');
    expect(formatted).toMatch(/Jan.*15.*2024/);
  });

  it('should handle null and undefined', () => {
    expect(formatDate(null)).toBe('N/A');
    expect(formatDate(undefined)).toBe('N/A');
  });

  it('should handle invalid dates', () => {
    expect(formatDate('invalid-date')).toBe('Invalid Date');
  });
});

describe('formatNumber', () => {
  it('should format numbers with thousand separators', () => {
    expect(formatNumber(1000)).toBe('1,000');
    expect(formatNumber(1234567)).toBe('1,234,567');
  });

  it('should handle decimal places', () => {
    expect(formatNumber(1234.567, 2)).toBe('1,234.57');
    expect(formatNumber(1000, 0)).toBe('1,000');
  });

  it('should handle null and undefined', () => {
    expect(formatNumber(null)).toBe('N/A');
    expect(formatNumber(undefined)).toBe('N/A');
  });

  it('should handle zero', () => {
    expect(formatNumber(0)).toBe('0');
  });
});

describe('truncateText', () => {
  it('should truncate text longer than maxLength', () => {
    expect(truncateText('This is a long text', 10)).toBe('This is...');
  });

  it('should not truncate text shorter than maxLength', () => {
    expect(truncateText('Short', 10)).toBe('Short');
  });

  it('should handle custom suffix', () => {
    expect(truncateText('This is a long text', 10, '…')).toBe('This is a…');
  });

  it('should handle null and undefined', () => {
    expect(truncateText(null, 10)).toBe('');
    expect(truncateText(undefined, 10)).toBe('');
  });

  it('should handle empty string', () => {
    expect(truncateText('', 10)).toBe('');
  });
});

describe('formatGrowthStage', () => {
  it('should format known growth stages', () => {
    expect(formatGrowthStage('seed')).toBe('Seed');
    expect(formatGrowthStage('early')).toBe('Early');
    expect(formatGrowthStage('growing')).toBe('Growing');
    expect(formatGrowthStage('late')).toBe('Late');
    expect(formatGrowthStage('exit')).toBe('Exit');
  });

  it('should capitalize unknown stages', () => {
    expect(formatGrowthStage('custom')).toBe('Custom');
  });

  it('should handle null and undefined', () => {
    expect(formatGrowthStage(null)).toBe('N/A');
    expect(formatGrowthStage(undefined)).toBe('N/A');
  });
});

describe('formatCustomerFocus', () => {
  it('should format known customer focuses', () => {
    expect(formatCustomerFocus('b2b')).toBe('B2B');
    expect(formatCustomerFocus('b2c')).toBe('B2C');
    expect(formatCustomerFocus('b2b_b2c')).toBe('B2B & B2C');
    expect(formatCustomerFocus('b2c_b2b')).toBe('B2C & B2B');
  });

  it('should uppercase unknown focuses', () => {
    expect(formatCustomerFocus('custom')).toBe('CUSTOM');
  });

  it('should handle null and undefined', () => {
    expect(formatCustomerFocus(null)).toBe('N/A');
    expect(formatCustomerFocus(undefined)).toBe('N/A');
  });
});

describe('getRelativeTime', () => {
  it('should return "Just now" for very recent dates', () => {
    const now = new Date();
    expect(getRelativeTime(now)).toBe('Just now');
  });

  it('should format minutes ago', () => {
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
    expect(getRelativeTime(fiveMinutesAgo)).toBe('5 minutes ago');
  });

  it('should format hours ago', () => {
    const twoHoursAgo = new Date(Date.now() - 2 * 60 * 60 * 1000);
    expect(getRelativeTime(twoHoursAgo)).toBe('2 hours ago');
  });

  it('should format days ago', () => {
    const threeDaysAgo = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000);
    expect(getRelativeTime(threeDaysAgo)).toBe('3 days ago');
  });

  it('should handle singular forms', () => {
    const oneMinuteAgo = new Date(Date.now() - 60 * 1000);
    expect(getRelativeTime(oneMinuteAgo)).toBe('1 minute ago');
  });

  it('should handle null and undefined', () => {
    expect(getRelativeTime(null)).toBe('N/A');
    expect(getRelativeTime(undefined)).toBe('N/A');
  });

  it('should handle invalid dates', () => {
    expect(getRelativeTime('invalid')).toBe('Invalid Date');
  });
});
