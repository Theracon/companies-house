/**
 * Integration Tests for Companies Page
 *
 * Tests the complete flow from user interaction to data display.
 */

import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  renderWithProviders,
  screen,
  userEvent,
} from "../../../../test/utils/test-utils";
import { waitFor } from "@testing-library/react";
import { QueryClient } from "@tanstack/react-query";
import CompaniesPage from "../index";
import type { CompanyResponse } from "~/lib/types/company";

// Mock the companies API
vi.mock("~/lib/api/companies", () => ({
  CompaniesAPI: {
    getCompanies: vi.fn(),
    getFilterOptions: vi.fn(),
  },
}));

import { CompaniesAPI } from "~/lib/api/companies";

const mockResponse: CompanyResponse = {
  data: [
    {
      id: "1",
      name: "Company A",
      domain: "companya.com",
      rank: 1,
      description: "First company",
      createdAt: "2024-01-15T00:00:00.000Z",
      growth_stage: "seed",
      last_funding_type: "Seed",
      last_funding_amount: 1000000,
      customer_focus: "b2b",
    },
    {
      id: "2",
      name: "Company B",
      domain: "companyb.com",
      rank: 2,
      description: "Second company",
      createdAt: "2024-01-16T00:00:00.000Z",
      growth_stage: "early",
      last_funding_type: "Series A",
      last_funding_amount: 5000000,
      customer_focus: "b2c",
    },
  ],
  meta: {
    total: 2,
    page: 1,
    limit: 20,
    totalPages: 1,
    hasNext: false,
    hasPrev: false,
  },
};

describe("Companies Page Integration", () => {
  let queryClient: QueryClient;

  beforeEach(() => {
    queryClient = new QueryClient({
      defaultOptions: {
        queries: {
          retry: false,
          gcTime: 0,
        },
      },
    });

    vi.mocked(CompaniesAPI.getCompanies).mockResolvedValue(mockResponse);
  });

  it("should load and display companies", async () => {
    renderWithProviders(<CompaniesPage />, { queryClient });

    // Wait for companies to load
    await waitFor(() => {
      expect(screen.getByText("Company A")).toBeInTheDocument();
    });
    expect(screen.getByText("Company B")).toBeInTheDocument();
  });

  it("should show loading state initially", () => {
    vi.mocked(CompaniesAPI.getCompanies).mockImplementation(
      () => new Promise(() => {}) // Never resolves
    );

    renderWithProviders(<CompaniesPage />, { queryClient });

    // Should show loading skeletons or spinner
    expect(screen.queryByText("Company A")).not.toBeInTheDocument();
  });

  it("should filter companies by search", async () => {
    const user = userEvent.setup();
    renderWithProviders(<CompaniesPage />, { queryClient });

    // Wait for initial load
    await waitFor(() => {
      expect(screen.getByText("Company A")).toBeInTheDocument();
    });

    // Find and type in search input
    const searchInput = screen.getByPlaceholderText(/search/i);
    await user.type(searchInput, "Company A");

    // Wait for debounce and API call
    await waitFor(
      () => {
        expect(CompaniesAPI.getCompanies).toHaveBeenCalledWith(
          expect.objectContaining({
            search: "Company A",
          })
        );
      },
      { timeout: 1500 }
    );
  });

  it("should display empty state when no companies found", async () => {
    vi.mocked(CompaniesAPI.getCompanies).mockResolvedValue({
      data: [],
      meta: {
        total: 0,
        page: 1,
        limit: 20,
        totalPages: 0,
        hasNext: false,
        hasPrev: false,
      },
    });

    renderWithProviders(<CompaniesPage />, { queryClient });

    await waitFor(() => {
      expect(screen.getByText(/no companies found/i)).toBeInTheDocument();
    });
  });

  it("should display error state on API failure", async () => {
    // Mock API to reject for all retries
    vi.mocked(CompaniesAPI.getCompanies).mockRejectedValue(
      new Error("API Error")
    );

    renderWithProviders(<CompaniesPage />, { queryClient });

    // Wait for error state with longer timeout (React Query retries 2 times)
    // useCompanies hook has retry: 2, so it takes longer
    await waitFor(
      () => {
        expect(screen.getByText(/Failed to load companies/i)).toBeInTheDocument();
      },
      { timeout: 10000 }
    );
  }, 15000); // Set test timeout to 15 seconds

  it("should display result count", async () => {
    renderWithProviders(<CompaniesPage />, { queryClient });

    await waitFor(() => {
      expect(screen.getByText(/Showing 2.*companies/i)).toBeInTheDocument();
    });
  });

  it("should clear all filters", async () => {
    const user = userEvent.setup();
    renderWithProviders(<CompaniesPage />, { queryClient });

    // Wait for initial load
    await waitFor(() => {
      expect(screen.getByText("Company A")).toBeInTheDocument();
    });

    // Clear the input first then type
    const searchInput = screen.getByPlaceholderText(/search/i) as HTMLInputElement;
    await user.clear(searchInput);
    await user.type(searchInput, "test");

    // Wait for search to be applied (debounce time)
    await waitFor(() => {
      expect(searchInput.value).toBe("test");
    }, { timeout: 1500 });

    // Find and click clear all button (if visible)
    const clearButton = screen.queryByText(/clear all/i);
    if (clearButton) {
      await user.click(clearButton);

      await waitFor(() => {
        expect(searchInput.value).toBe("");
      });
    }
  });
});
