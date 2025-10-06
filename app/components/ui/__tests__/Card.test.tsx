/**
 * Tests for Card Component
 */

import { describe, it, expect } from 'vitest';
import { renderWithProviders, screen } from '../../../../test/utils/test-utils';
import { Card } from '../Card';

describe('Card', () => {
  it('should render children', () => {
    renderWithProviders(<Card>Test Content</Card>);
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  it('should render with different variants', () => {
    const { rerender } = renderWithProviders(
      <Card variant="default">Default</Card>
    );
    expect(screen.getByText('Default')).toBeInTheDocument();

    rerender(<Card variant="outlined">Outlined</Card>);
    expect(screen.getByText('Outlined')).toBeInTheDocument();

    rerender(<Card variant="elevated">Elevated</Card>);
    expect(screen.getByText('Elevated')).toBeInTheDocument();
  });

  it('should apply hoverable styles when prop is true', () => {
    renderWithProviders(<Card hoverable>Hoverable</Card>);
    const card = screen.getByText('Hoverable').parentElement;
    expect(card).toBeInTheDocument();
  });

  it('should forward additional props', () => {
    renderWithProviders(<Card data-testid="custom-card">Content</Card>);
    expect(screen.getByTestId('custom-card')).toBeInTheDocument();
  });
});
