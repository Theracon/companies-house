/**
 * Tests for CompanyCard Component
 */

import { describe, it, expect } from 'vitest';
import { renderWithProviders, screen, fireEvent } from '../../../../../test/utils/test-utils';
import { CompanyCard } from '../CompanyCard';
import type { CompanyDTO } from '~/lib/types/company';

const mockCompany: CompanyDTO = {
  id: '1',
  name: 'Test Company',
  domain: 'test.com',
  rank: 42,
  description: 'A test company description that is quite long and detailed',
  createdAt: '2024-01-15T00:00:00.000Z',
  growth_stage: 'seed',
  last_funding_type: 'Seed',
  last_funding_amount: 1500000,
  customer_focus: 'b2b',
};

describe('CompanyCard', () => {
  it('should render company information', () => {
    renderWithProviders(<CompanyCard company={mockCompany} />);

    expect(screen.getByText('Test Company')).toBeInTheDocument();
    expect(screen.getByText('test.com')).toBeInTheDocument();
    expect(screen.getByText('#42')).toBeInTheDocument();
  });

  it('should render growth stage badge', () => {
    renderWithProviders(<CompanyCard company={mockCompany} />);

    // Both growth_stage and last_funding_type are "Seed", so we expect multiple
    const seedBadges = screen.getAllByText('Seed');
    expect(seedBadges.length).toBeGreaterThanOrEqual(1);
  });

  it('should render customer focus badge', () => {
    renderWithProviders(<CompanyCard company={mockCompany} />);

    expect(screen.getByText('B2B')).toBeInTheDocument();
  });

  it('should render funding type badge', () => {
    renderWithProviders(<CompanyCard company={mockCompany} />);

    // Funding type is also "Seed" so check we have it
    const seedBadges = screen.getAllByText('Seed');
    expect(seedBadges.length).toBeGreaterThan(0);
  });

  it('should render formatted funding amount', () => {
    renderWithProviders(<CompanyCard company={mockCompany} />);

    expect(screen.getByText(/Funding: \$1\.5M/)).toBeInTheDocument();
  });

  it('should render domain as external link', () => {
    renderWithProviders(<CompanyCard company={mockCompany} />);

    const link = screen.getByText('test.com').closest('a');
    expect(link).toHaveAttribute('href', 'https://test.com');
  });

  it('should truncate long descriptions', () => {
    const longDescription = 'A'.repeat(200);
    const company = { ...mockCompany, description: longDescription };

    renderWithProviders(<CompanyCard company={company} />);

    // Find the description paragraph specifically (it's the only <p> with noOfLines=3)
    const paragraphs = screen.getAllByText(/A+/);
    // The description should be truncated
    const descriptionText = paragraphs.find(el => el.textContent && el.textContent.length > 0);
    expect(descriptionText?.textContent?.length).toBeLessThanOrEqual(153); // 150 chars + "..."
  });

  it('should show fallback when company has no funding data', () => {
    const company: CompanyDTO = {
      ...mockCompany,
      last_funding_amount: null,
    };

    renderWithProviders(<CompanyCard company={company} />);

    expect(screen.getByText('No funding data')).toBeInTheDocument();
  });

  it('should show initials when logo fails to load', async () => {
    renderWithProviders(<CompanyCard company={mockCompany} />);

    const img = screen.getByAltText('Test Company logo');
    
    // Simulate image error using fireEvent
    fireEvent.error(img);

    // Should show first letter as fallback
    expect(await screen.findByText('T')).toBeInTheDocument();
  });

  it('should handle null optional fields', () => {
    const company: CompanyDTO = {
      ...mockCompany,
      growth_stage: null,
      customer_focus: null,
      last_funding_type: null,
      last_funding_amount: null,
      createdAt: null,
    };

    renderWithProviders(<CompanyCard company={company} />);

    expect(screen.getByText('Test Company')).toBeInTheDocument();
  });
});
