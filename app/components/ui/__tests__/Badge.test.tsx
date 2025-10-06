/**
 * Tests for Badge Component
 */

import { describe, it, expect } from 'vitest';
import { renderWithProviders, screen } from '../../../../test/utils/test-utils';
import { Badge } from '../Badge';

describe('Badge', () => {
  it('should render with text', () => {
    renderWithProviders(<Badge type="brand">Test Badge</Badge>);
    expect(screen.getByText('Test Badge')).toBeInTheDocument();
  });

  it('should render with different types', () => {
    const { rerender } = renderWithProviders(<Badge type="brand">Brand</Badge>);
    expect(screen.getByText('Brand')).toBeInTheDocument();

    rerender(<Badge type="success">Success</Badge>);
    expect(screen.getByText('Success')).toBeInTheDocument();

    rerender(<Badge type="error">Error</Badge>);
    expect(screen.getByText('Error')).toBeInTheDocument();
  });

  it('should render with different variants', () => {
    const { rerender } = renderWithProviders(
      <Badge type="brand" variant="solid">Solid</Badge>
    );
    expect(screen.getByText('Solid')).toBeInTheDocument();

    rerender(<Badge type="brand" variant="subtle">Subtle</Badge>);
    expect(screen.getByText('Subtle')).toBeInTheDocument();

    rerender(<Badge type="brand" variant="outline">Outline</Badge>);
    expect(screen.getByText('Outline')).toBeInTheDocument();
  });
});
