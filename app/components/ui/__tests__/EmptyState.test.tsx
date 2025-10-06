/**
 * Tests for EmptyState Component
 */

import { describe, it, expect } from 'vitest';
import { renderWithProviders, screen } from '../../../../test/utils/test-utils';
import { EmptyState } from '../EmptyState';
import { HiOfficeBuilding } from 'react-icons/hi';

describe('EmptyState', () => {
  it('should render title and description', () => {
    renderWithProviders(
      <EmptyState 
        title="No Results" 
        description="Try adjusting your filters"
      />
    );
    
    expect(screen.getByText('No Results')).toBeInTheDocument();
    expect(screen.getByText('Try adjusting your filters')).toBeInTheDocument();
  });

  it('should render with icon', () => {
    renderWithProviders(
      <EmptyState 
        icon={<HiOfficeBuilding data-testid="icon" />}
        title="No Companies"
      />
    );
    
    expect(screen.getByTestId('icon')).toBeInTheDocument();
  });

  it('should render without description', () => {
    renderWithProviders(<EmptyState title="Empty" />);
    expect(screen.getByText('Empty')).toBeInTheDocument();
  });
});
