# Implementation Strategy: Company Feed with Filters
## Specter Frontend Test - October 6, 2025

**Complete Consolidated Implementation Guide**

---

## Table of Contents
1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [Database Schema](#database-schema)
4. [Architecture & Design](#architecture--design)
5. [UX Design Philosophy](#ux-design-philosophy)
6. [Key Technical Decisions](#key-technical-decisions)
7. [Phase 0-12: Implementation Plan](#implementation-plan)
8. [Execution Checklist](#execution-checklist)
9. [Testing Strategy](#testing-strategy)
10. [Production Considerations](#production-considerations)
11. [Resources & Tips](#resources--tips)

---

## Project Overview

### Objective
Build a company listing page with an intuitive filtering and sorting experience that showcases modern React development practices, clean architecture, and exceptional UX design.

### Core Requirements
- ✅ Create `/api/companies` endpoint using Prisma
- ✅ Create `/companies` frontend route with React Query
- ✅ Design intuitive filtering experience (not traditional forms)
- ✅ Implement sorting functionality
- ✅ Display companies with clean, user-friendly UI
- ✅ Use company logos via `https://app.tryspecter.com/logo?domain={domain}`

### Success Criteria
- Clean, modular, and maintainable code
- Exceptional UX with minimal friction
- Comprehensive test coverage (>80%)
- Production-ready implementation
- Demonstrates creativity and attention to detail

---

## Technology Stack

### Current Stack
- **Frontend**: React 19.1.0
- **Routing**: React Router v7.5.3
- **UI Library**: Chakra UI v2.10.7
- **State Management**: @tanstack/react-query v5.75.5
- **Backend**: @react-router/node (server-side)
- **Database ORM**: Prisma v6.7.0 (PostgreSQL)
- **Animation**: Framer Motion v12.10.4
- **Icons**: React Icons v5.5.0
- **Styling**: Emotion (with Chakra)

---

## Database Schema

### Company Model
```prisma
model Company {
  id                  String    @id @default(uuid())
  name                String
  domain              String
  rank                Int
  description         String
  createdAt           DateTime? @default(now())
  growth_stage        String?   // seed, growing, late, exit, early
  last_funding_type   String?   // Angel, Convertible Note, etc.
  last_funding_amount BigInt?   // USD
  customer_focus      String?   // b2b, b2c, b2b_b2c, b2c_b2b
}
```

### Filterable Fields
1. **Text Search**: name, domain, description
2. **Numeric**: rank, last_funding_amount
3. **Categorical**: growth_stage, customer_focus, last_funding_type
4. **Date**: createdAt

---

## Architecture & Design

### File Structure
```
app/
├── routes/
│   ├── api/companies.ts
│   └── companies/
│       ├── index.tsx
│       └── components/
├── components/ui/
├── lib/
│   ├── api/
│   ├── hooks/
│   ├── services/
│   └── types/
├── styles/branding.ts
└── utils/
```

### Design Principles
1. **Single Responsibility**: Each file/function has one clear purpose
2. **DRY**: Reusable functions and components
3. **Type Safety**: Comprehensive TypeScript types
4. **Performance**: Optimized rendering with lazy loading, memoization, and code splitting
5. **Accessibility**: WCAG 2.1 AA compliant
6. **Progressive Enhancement**: Works without JS, enhanced with it

---

## UX Design Philosophy

### Filter System: Smart Search + Progressive Disclosure

```
┌─────────────────────────────────────────────────┐
│  🔍  Search companies, domains...          ⌘K   │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│  🌱 Growth  💼 Focus  💰 Funding  ⭐ Top 100    │  ← Quick Filters
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│  Active: [Search: google ✕] [Growth: seed ✕]    │  ← Active Filters
│  Showing 42 results · Clear All                 │
└─────────────────────────────────────────────────┘

▼ Advanced Filters                                   ← Expandable
  ├─ Rank Range
  ├─ Funding Amount
  └─ Date Added
```

**Key UX Principles:**
1. Progressive Disclosure - Start simple, reveal complexity as needed
2. Immediate Feedback - Real-time updates
3. Visual Hierarchy - Important actions prominent
4. Reversibility - Easy to undo actions

---

## Key Technical Decisions

### 1. Filter UX
**Decision**: Smart search + quick filters + advanced panel
**Rationale**: Balances simplicity with power

### 2. Pagination
**Decision**: Infinite scroll (with "Load More" fallback)
**Rationale**: Better mobile UX, more engaging

### 3. State Management
**Decision**: React Query + custom hooks + URL sync
**Rationale**: Efficient caching, shareable URLs

### 4. Component Architecture
**Decision**: Shared UI library + page-specific components
**Rationale**: Reusability without over-abstraction

### 5. Testing Strategy
**Decision**: 60% unit, 30% component, 10% integration
**Rationale**: Test pyramid for comprehensive coverage

---

## Implementation Plan

### Timeline: ~12 Hours Total

| Phase | Time | Focus |
|-------|------|-------|
| 0. Foundation | 30m | Types, utils, branding |
| 1. Backend API | 45m | Endpoint, service layer |
| 2. Component Library | 1h | Reusable UI components |
| 3. Data Layer | 45m | React Query, hooks |
| 4. Company Display | 1h | Card, list components |
| 5. Filter System | 2h | Search, filters, chips |
| 6. Sorting | 30m | Sort control |
| 7. Pagination | 30m | Infinite scroll |
| 8. Page Assembly | 1h | Wire everything together |
| 9. Polish | 45m | Animations, performance |
| 10. Testing | 1.5h | Comprehensive tests |
| 11. Documentation | 30m | Comments, README |
| 12. Final Review | 1h | QA, polish |

---

### PHASE 0: Foundation (30 min)

#### Tasks:
1. **Create Branding System** (`app/styles/branding.ts`)
   - Extract colors from existing theme
   - Define spacing scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64
   - Typography scale: xs, sm, md, lg, xl, 2xl, 3xl, 4xl
   - Border radius: sm, md, lg, xl, 2xl, full
   - Shadows: sm, md, lg, xl, 2xl
   - Transitions: fast (150ms), normal (250ms), slow (350ms)
   - Breakpoints: sm (480px), md (768px), lg (1024px), xl (1280px)

2. **Define Types** (`app/lib/types/`)
   - `company.ts`: Company, CompanyDTO, CompanyResponse
   - `filters.ts`: FilterState, FilterOptions, SortOption, FilterPreset, FilterPresetsStore
   - `api.ts`: APIResponse, APIError, QueryParams
   - `pagination.ts`: PaginationState, PaginationMeta

3. **Create Utilities** (`app/utils/`)
   - `formatters.ts`: formatCurrency, formatDate, formatNumber, truncateText
   - `validators.ts`: isValidDomain, isValidAmount, sanitizeInput
   - `helpers.ts`: debounce, throttle, buildQueryString

#### Deliverables:
- ✅ Complete branding system
- ✅ All type definitions
- ✅ Utility functions

---

### PHASE 1: Backend API (45 min)

#### Task 1.1: API Route (`app/routes/api/companies.ts`)

**Query Parameters:**
```
?search=google              # Text search
&growth_stage=seed,growing  # Multiple values
&customer_focus=b2b         # Single value
&rank_min=1&rank_max=100    # Range
&funding_min=1000000        # Minimum funding
&sort=rank                  # Sort field
&order=asc                  # Sort direction
&page=1                     # Page number
&limit=20                   # Items per page
```

**Response Format:**
```typescript
{
  data: Company[],
  meta: {
    total: number,
    page: number,
    limit: number,
    totalPages: number,
    hasNext: boolean,
    hasPrev: boolean
  }
}
```

#### Task 1.2: Service Layer (`app/lib/services/companyService.ts`)

```typescript
class CompanyService {
  static buildWhereClause(filters: FilterState): Prisma.CompanyWhereInput
  static buildOrderBy(sort: SortOption): Prisma.CompanyOrderByWithRelationInput
  static async getCompanies(params: QueryParams): Promise<CompanyResponse>
  static async getFilterOptions(): Promise<FilterOptions>
  static async getCompanyCount(filters: FilterState): Promise<number>
}
```

#### Deliverables:
- ✅ Working `/api/companies` endpoint
- ✅ Service layer with business logic
- ✅ API tests
- ✅ Error handling

---

### PHASE 2: Component Library (1 hour)

#### UI Components (`app/components/ui/`)

1. **Card.tsx** - Flexible card component
2. **Badge.tsx** - Custom badges with color coding
3. **FilterChip.tsx** - Removable filter chips
4. **EmptyState.tsx** - Empty state component
5. **LoadingState.tsx** - Loading skeletons
6. **ErrorState.tsx** - Error display

#### Form Components (`app/components/ui/form/`)

7. **SearchInput.tsx** - Enhanced search with debounce
8. **FilterDropdown.tsx** - Multi-select dropdown
9. **RangeSlider.tsx** - Dual-handle range slider

#### Layout Components (`app/components/layout/`)

10. **PageContainer.tsx** - Page wrapper
11. **PageHeader.tsx** - Page header

#### Performance Considerations:
- Wrap pure components with `React.memo()` to prevent unnecessary re-renders
- Use lazy imports for modals and heavy components: `const Modal = lazy(() => import('./Modal'))`
- Implement proper prop comparison functions for complex components

#### Deliverables:
- ✅ 11 reusable components
- ✅ Full TypeScript support
- ✅ Consistent branding
- ✅ Memoized components where appropriate

---

### PHASE 3: Data Layer (45 min)

#### API Client (`app/lib/api/companies.ts`)

```typescript
export class CompaniesAPI {
  static async getCompanies(params: QueryParams): Promise<CompanyResponse>
  static async getFilterOptions(): Promise<FilterOptions>
}
```

#### React Query Hooks

**useCompanies.ts**
```typescript
export function useCompanies(filters, sort, pagination) {
  return useQuery({
    queryKey: ['companies', filters, sort, pagination],
    queryFn: () => CompaniesAPI.getCompanies({...}),
    staleTime: 60000, // Cache for 1 minute
    cacheTime: 300000, // Keep in cache for 5 minutes
    keepPreviousData: true, // Smooth pagination UX
    refetchOnWindowFocus: false, // Don't refetch on tab focus
  });
}
```

**React Query Caching Strategy:**
- All API requests are automatically cached by React Query
- Cache keys include filters, sort, and pagination for granular caching
- Stale-while-revalidate pattern for instant UI updates
- Background refetching keeps data fresh
- Cache persists across component unmounts
- Automatic cache invalidation on mutations

**Note for Production:** While React Query provides excellent client-side caching, consider adding Redis on the backend for:
- API response caching (reduce database load)
- Filter preset storage (user preferences)
- Popular search queries (quick lookups)
- Session data management

#### Business Logic Hooks

- **useFilters.ts** - Manages filter state + URL sync + filter presets
- **usePagination.ts** - Manages pagination state
- **useSort.ts** - Manages sort state

#### Deliverables:
- ✅ API client
- ✅ React Query hooks with caching configured
- ✅ Business logic hooks
- ✅ URL synchronization
- ✅ React Query automatic request caching

---

### PHASE 4: Company Display (1 hour)

#### CompanyCard (`app/routes/companies/components/CompanyCard.tsx`)

**Features:**
- Company logo with lazy loading (using `loading="lazy"` attribute)
- Intersection Observer for viewport-based loading
- Low-quality placeholder while image loads
- Company name (bold, truncated)
- Domain (clickable link)
- Description (truncated)
- Rank badge
- Growth stage badge
- Customer focus badge
- Funding info
- Hover effects

**Performance:**
- Memoize component with `React.memo()` and custom comparison
- Use `useMemo()` for computed values (formatted funding amount, etc.)
- Lazy load images only when near viewport

#### CompanyList (`app/routes/companies/components/CompanyList.tsx`)

**Features:**
- Responsive grid (1-4 columns)
- Empty state
- Loading state (skeletons)
- Error state
- Stagger animation

**Performance:**
- Virtualized rendering for large lists (consider `react-window` if >100 items)
- Memoize list items with `React.memo()`
- Use `useCallback()` for event handlers passed to children
- Implement intersection observer for lazy rendering of off-screen cards

#### Deliverables:
- ✅ CompanyCard component (memoized, with lazy image loading)
- ✅ CompanyList component (virtualized for large lists)
- ✅ Responsive design
- ✅ Animations
- ✅ Optimized rendering performance

---

### PHASE 5: Filter System (2 hours)

#### SearchInput (`app/routes/companies/components/SearchInput.tsx`)

**Features:**
- Prominent input
- Search icon
- Clear button
- Keyboard shortcut (⌘K)
- Debounced onChange (300ms)
- Loading indicator

#### QuickFilters (`app/routes/companies/components/QuickFilters.tsx`)

**Filters:**
1. Growth Stage (dropdown)
2. Customer Focus (dropdown)
3. Funding Type (dropdown)
4. Top Ranked (quick toggle)

#### AdvancedFilters (`app/routes/companies/components/AdvancedFilters.tsx`)

**Filters:**
1. Rank Range (dual slider)
2. Funding Amount (dual slider, logarithmic)
3. Date Added (date range)

#### ActiveFilters (`app/routes/companies/components/ActiveFilters.tsx`)

**Features:**
- Display active filters as chips
- Remove individual filter
- Clear all button
- Result count

#### FilterBar (`app/routes/companies/components/FilterBar.tsx`)

Combines all filter components

#### Filter Presets System (`app/lib/hooks/useFilterPresets.ts`)

**Purpose:** Save user's filter configurations for quick reuse

**Data Structure:**
```typescript
interface FilterPreset {
  id: string; // UUID
  name: string; // User-provided or auto-generated
  filters: FilterState;
  timestamp: number;
  usageCount: number; // Track popularity
}

interface FilterPresetsStore {
  presets: FilterPreset[];
  maxPresets: 5; // Keep only last 5
  addPreset: (preset: Omit<FilterPreset, 'id' | 'timestamp'>) => void;
  removePreset: (id: string) => void;
  applyPreset: (id: string) => void;
  getRecentPresets: () => FilterPreset[];
}
```

**Implementation:**
```typescript
export function useFilterPresets() {
  // Store in localStorage for persistence across sessions
  const [presets, setPresets] = useState<FilterPreset[]>(() => {
    const saved = localStorage.getItem('filterPresets');
    return saved ? JSON.parse(saved) : [];
  });

  const addPreset = useCallback((filters: FilterState) => {
    const newPreset: FilterPreset = {
      id: crypto.randomUUID(),
      name: generatePresetName(filters), // e.g., "Seed stage, B2B"
      filters,
      timestamp: Date.now(),
      usageCount: 0,
    };

    setPresets(prev => {
      const updated = [newPreset, ...prev];
      // Keep only last 5 presets
      const limited = updated.slice(0, 5);
      localStorage.setItem('filterPresets', JSON.stringify(limited));
      return limited;
    });
  }, []);

  const applyPreset = useCallback((id: string) => {
    const preset = presets.find(p => p.id === id);
    if (preset) {
      // Increment usage count
      setPresets(prev => 
        prev.map(p => 
          p.id === id ? { ...p, usageCount: p.usageCount + 1 } : p
        )
      );
      return preset.filters;
    }
    return null;
  }, [presets]);

  return { presets, addPreset, applyPreset, removePreset };
}
```

**UI Integration:**
- Add "Save Filter" button in FilterBar
- Show dropdown with recent presets (max 5)
- Display preset name with preview of filters
- Click to apply preset
- Option to delete preset

**Example UI:**
```
┌────────────────────────────────────────┐
│ 💾 Saved Filters (3)              ▼   │
├────────────────────────────────────────┤
│ Seed stage, B2B (Used 5 times)    🗑  │
│ Series A, High funding (Used 2x)  🗑  │
│ Top 100 companies (Used 1x)       🗑  │
├────────────────────────────────────────┤
│ + Save current filters                 │
└────────────────────────────────────────┘
```

**Production Note:** 
- Current implementation uses `localStorage` for client-side storage
- **In production**, migrate to Redis/database for:
  - Cross-device synchronization
  - User account-based storage
  - Shareable filter presets
  - Analytics on popular filter combinations
  - Infinite storage (not limited to 5)
  - Team/workspace shared presets

#### Deliverables:
- ✅ Complete filter system
- ✅ Smart search
- ✅ Quick filters
- ✅ Advanced filters
- ✅ Active filters display
- ✅ Filter presets (save/load last 5)
- ✅ localStorage persistence

---

### PHASE 6: Sorting (30 min)

#### SortControl (`app/routes/companies/components/SortControl.tsx`)

**Sort Options:**
1. Rank (Low to High / High to Low) - DEFAULT
2. Name (A to Z / Z to A)
3. Funding (High to Low / Low to High)
4. Date Added (Newest / Oldest)

**Features:**
- Dropdown button
- Current sort highlighted
- Direction indicators (↑/↓)
- Keyboard navigation

#### Deliverables:
- ✅ Sort control
- ✅ Integration with API
- ✅ Smooth transitions

---

### PHASE 7: Pagination (30 min)

#### Infinite Scroll (Recommended)

**Features:**
- Intersection Observer
- "Load More" button (fallback)
- Loading spinner
- "Back to Top" button
- Results count

**Alternative**: Traditional pagination with page numbers

#### Deliverables:
- ✅ Infinite scroll OR pagination
- ✅ Loading states
- ✅ URL synchronization

---

### PHASE 8: Page Assembly (1 hour)

#### Companies Page (`app/routes/companies/index.tsx`)

**Layout:**
```tsx
<PageContainer>
  <PageHeader title="Company Directory" />
  <FilterBar />
  <Toolbar>
    <ResultCount />
    <ViewToggle />
    <SortControl />
  </Toolbar>
  <CompanyList />
  <InfiniteScroll />
</PageContainer>
```

#### Update Routes (`app/routes.ts`)

```typescript
export default [
  index("routes/home.tsx"),
  route("companies", "routes/companies/index.tsx"),
  route("api/companies", "routes/api/companies.ts"),
] satisfies RouteConfig;
```

#### Deliverables:
- ✅ Complete companies page
- ✅ All components integrated
- ✅ Routes configured
- ✅ Error handling

---

### PHASE 9: Polish & Performance (45 min)

#### Animations
- Page load animation
- Card entrance (stagger)
- Filter transitions
- Micro-interactions

#### Performance Optimizations (Critical)

**1. Memoization Strategy:**
```typescript
// Memoize expensive calculations
const filteredCompanies = useMemo(
  () => companies.filter(filterFn),
  [companies, filters]
);

// Memoize callbacks passed to children
const handleFilterChange = useCallback(
  (filter) => setFilter(filter),
  [setFilter]
);

// Memoize components
const CompanyCard = React.memo(CompanyCardComponent, (prev, next) => {
  return prev.company.id === next.company.id;
});
```

**2. Lazy Loading Strategy:**
```typescript
// Lazy load route components
const CompaniesPage = lazy(() => import('./routes/companies'));

// Lazy load heavy components (modals, drawers)
const CompanyDetailModal = lazy(() => import('./components/CompanyDetailModal'));
const AdvancedFilters = lazy(() => import('./components/AdvancedFilters'));

// Lazy load images
<img 
  src={logoUrl} 
  loading="lazy" 
  onError={handleImageError}
  alt={companyName}
/>

// Intersection Observer for custom lazy rendering
const { ref, inView } = useInView({
  triggerOnce: true,
  threshold: 0.1,
});
```

**3. Code Splitting:**
- Split by route (automatic with React Router)
- Dynamic imports for modals and heavy components
- Separate vendor bundles
- Lazy load Framer Motion animations

**4. Debouncing & Throttling:**
- Search input: debounce 300ms
- Scroll events: throttle 100ms
- Filter changes: debounce 200ms
- Window resize: throttle 150ms

**5. React Query Optimizations:**
```typescript
// Optimize query configuration
useQuery({
  queryKey: ['companies', filters],
  queryFn: fetchCompanies,
  staleTime: 60000, // 1 minute
  cacheTime: 300000, // 5 minutes
  keepPreviousData: true, // For smooth pagination
  refetchOnWindowFocus: false,
});
```

**6. Render Optimization:**
- Use `React.memo()` on all list items
- Implement virtual scrolling for lists >100 items
- Avoid inline function definitions in JSX
- Use `key` props correctly (stable, unique IDs)
- Minimize re-renders with proper state structure

**7. Image Optimization:**
- Lazy load all company logos
- Add low-quality placeholders (LQIP)
- Use proper image formats (WebP with fallback)
- Implement progressive image loading
- Cache logos in browser storage

**8. Bundle Optimization:**
- Tree shaking (remove unused code)
- Minimize vendor bundle size
- Use production build optimizations
- Analyze bundle with `npm run build --profile`

#### Accessibility
- Full keyboard navigation
- ARIA labels on all interactive elements
- Screen reader support with live regions
- Focus management in modals
- Color contrast (WCAG AA) - 4.5:1 minimum

#### Deliverables:
- ✅ Smooth 60fps animations
- ✅ Comprehensive memoization applied
- ✅ Lazy loading for images and components
- ✅ Debouncing/throttling on all expensive operations
- ✅ Code splitting implemented
- ✅ Virtual scrolling (if needed)
- ✅ Full accessibility compliance

---

### PHASE 10: Testing (1.5 hours)

#### Unit Tests
- `utils/__tests__/formatters.test.ts`
- `utils/__tests__/validators.test.ts`
- `services/__tests__/companyService.test.ts`

#### Component Tests
- UI components (Card, Badge, FilterChip, etc.)
- Feature components (CompanyCard, FilterBar, etc.)

#### Hook Tests
- `useFilters.test.tsx`
- `usePagination.test.tsx`
- `useCompanies.test.tsx`

#### Integration Tests
- Filter flow
- Sort flow
- Pagination flow

#### API Tests
- API endpoint tests

**Coverage Goal**: >80%

#### Deliverables:
- ✅ Comprehensive test suite
- ✅ >80% coverage
- ✅ All critical paths tested

---

### PHASE 11: Documentation (30 min)

#### Code Documentation
- JSDoc for all exported functions
- JSDoc for all components
- Inline comments for complex logic

#### README Updates
```markdown
## Features
- Smart search
- Intuitive filtering
- Flexible sorting
- Responsive design
- Accessible (WCAG 2.1 AA)

## Architecture
[Brief overview]

## API Documentation
### GET /api/companies
[Parameters, Response]
```

#### Production Notes
Create `PRODUCTION_NOTES.md` covering:
- Scalability considerations
- Performance optimizations
- Security best practices
- Monitoring strategy
- Database indexing

#### Deliverables:
- ✅ All code documented
- ✅ Updated README
- ✅ Production notes

---

### PHASE 12: Final Review (1 hour)

#### Code Quality
- Remove console.logs
- Remove commented code
- Fix ESLint warnings
- Format code (Prettier)
- Check for magic numbers

#### Functionality Check
- All filters working
- Sorting working
- Pagination working
- Search working
- URL sync working
- Error states correct

#### Performance Check
- Run Lighthouse audit (>90)
- Check bundle size (<500KB)
- Test API response times
- Verify lazy loading

#### Final QA
- Complete user flow
- Test edge cases
- Test on slow network
- Verify responsive design
- Test keyboard navigation
- Test screen reader

#### Deliverables:
- ✅ Production-ready code
- ✅ All tests passing
- ✅ Lighthouse score >90
- ✅ Ready for demo

---

## Execution Checklist

### Quick Reference

**Phase 0: Foundation** (30m)
- [ ] Create branding.ts
- [ ] Create all types
- [ ] Create utility functions

**Phase 1: Backend API** (45m)
- [ ] Create API endpoint
- [ ] Create service layer
- [ ] Write API tests

**Phase 2: Component Library** (1h)
- [ ] Create 11 reusable components
- [ ] Add TypeScript types
- [ ] Style consistently

**Phase 3: Data Layer** (45m)
- [ ] Create API client
- [ ] Create React Query hooks (with caching configured)
- [ ] Verify React Query automatic request caching
- [ ] Create business logic hooks

**Phase 4: Company Display** (1h)
- [ ] Create CompanyCard
- [ ] Create CompanyList
- [ ] Add responsive design

**Phase 5: Filter System** (2h)
- [ ] Create SearchInput
- [ ] Create QuickFilters
- [ ] Create AdvancedFilters
- [ ] Create ActiveFilters
- [ ] Create FilterBar
- [ ] Create useFilterPresets hook (save last 5 in localStorage)
- [ ] Add "Saved Filters" dropdown UI
- [ ] Implement save/load/delete preset functionality

**Phase 6: Sorting** (30m)
- [ ] Create SortControl
- [ ] Integrate with API

**Phase 7: Pagination** (30m)
- [ ] Create pagination/infinite scroll
- [ ] Add loading states

**Phase 8: Page Assembly** (1h)
- [ ] Create companies page
- [ ] Update routes
- [ ] Wire up all components

**Phase 9: Polish** (45m)
- [ ] Add animations
- [ ] Implement comprehensive memoization (useMemo, useCallback, React.memo)
- [ ] Add lazy loading for images (loading="lazy", Intersection Observer)
- [ ] Add lazy imports for heavy components (React.lazy)
- [ ] Implement code splitting
- [ ] Add debouncing/throttling
- [ ] Optimize React Query configuration
- [ ] Consider virtual scrolling for large lists
- [ ] Ensure accessibility

**Phase 10: Testing** (1.5h)
- [ ] Write unit tests
- [ ] Write component tests
- [ ] Write integration tests
- [ ] Achieve >80% coverage

**Phase 11: Documentation** (30m)
- [ ] Add JSDoc comments
- [ ] Update README
- [ ] Create production notes

**Phase 12: Final Review** (1h)
- [ ] Code quality check
- [ ] Functionality check
- [ ] Performance check
- [ ] Final QA

---

## Testing Strategy

### Test Pyramid

**Unit Tests (60%)**
- Utility functions
- Service layer
- Helpers and formatters

**Component Tests (30%)**
- UI components
- Feature components
- Hooks

**Integration Tests (10%)**
- Full user flows
- API integration
- State management

---

## Production Considerations

### Scalability

**Database:**
- Add indexes on filtered columns
- Use full-text search indexes
- Consider read replicas

**Caching:**

*Client-Side (Implemented):*
- React Query for all API requests (automatic caching)
- localStorage for filter presets (last 5)
- Browser cache for static assets

*Server-Side (Production):*
- Redis for API response caching
- Redis for user filter presets (cross-device sync)
- Redis for popular search queries
- Cache filter options (rarely change)
- CDN for static assets (images, JS, CSS)

*Cache Strategy:*
- Filter presets: Store per user in Redis with 30-day TTL
- API responses: Cache common queries for 5 minutes
- Filter options: Cache for 1 hour (update on data changes)
- Company logos: CDN cache with 1-year expiry

**API Optimization:**
- Rate limiting
- Request deduplication
- Compression (gzip/brotli)

### Monitoring

**Metrics:**
- API response times
- Database query performance
- Error rates
- User engagement

**Tools:**
- Sentry for error tracking
- LogRocket for session replay
- Datadog/New Relic for APM
- Google Analytics

### Security

- Sanitize all user inputs
- Validate query parameters
- Rate limiting per IP
- GDPR compliance

### Performance Budget

**Targets:**
- First Contentful Paint: <1.5s
- Time to Interactive: <3s
- Bundle Size: <500KB
- API Response: <200ms (p95)
- Lighthouse Score: >90

---

## Resources & Tips

### Pro Tips

1. **Start with Data Flow** - Get API working first
2. **Build Bottom-Up** - Start with smallest components
3. **Test Early** - Write tests as you build
4. **Commit Frequently** - Small, logical chunks
5. **Think Production** - Consider scale from day 1

### Common Pitfalls to Avoid

1. ❌ Over-engineering - Don't build unneeded features
2. ❌ Under-engineering - Don't skip error handling
3. ❌ Premature optimization - Get it working first
4. ❌ Ignoring mobile - Test frequently
5. ❌ Skipping tests - Tests save time
6. ❌ Poor naming - Use descriptive names
7. ❌ Large commits - Commit small chunks
8. ❌ Copy-paste - Abstract repeated code
9. ❌ Magic numbers - Use constants
10. ❌ Unclear types - Avoid `any`

### Success Criteria Checklist

**Must Have ✅**
- [ ] All filters working
- [ ] Sorting functional
- [ ] Pagination working
- [ ] Search with debouncing
- [ ] Responsive design
- [ ] Loading and error states
- [ ] URL synchronization
- [ ] >80% test coverage
- [ ] TypeScript strict mode
- [ ] Accessible
- [ ] Lazy loading for images implemented
- [ ] Memoization applied (useMemo, useCallback, React.memo)
- [ ] Code splitting for heavy components

**Should Have 🌟**
- [ ] Smooth animations
- [ ] Lighthouse score >90
- [ ] Component documentation
- [ ] Comprehensive README
- [ ] Production notes
- [ ] Clean code
- [ ] Virtual scrolling (if list >100 items)

**Nice to Have 🚀**
- [ ] Advanced animations
- [ ] Storybook
- [ ] E2E tests
- [ ] Performance monitoring
- [ ] Error tracking

---

## Questions to Ask Yourself

As you build, continuously ask:

1. **Functionality**: Does this work correctly in all scenarios?
2. **UX**: Is this intuitive? Would I enjoy using this?
3. **Performance**: Is this fast enough?
4. **Scalability**: Would this work with 1M records?
5. **Maintainability**: Can someone else understand this code?
6. **Accessibility**: Can everyone use this feature?
7. **Production**: Is this ready for real users?
8. **Testing**: How do I know this works?

---

## Additional Resources

### Documentation
- [React Router v7 Docs](https://reactrouter.com/)
- [Chakra UI v2 Docs](https://v2.chakra-ui.com/)
- [React Query Docs](https://tanstack.com/query/latest)
- [Prisma Docs](https://www.prisma.io/docs)

### Design Inspiration
- Linear (filtering UX)
- Notion (search UX)
- Airtable (data display)
- Stripe Dashboard (clean UI)

---

## Conclusion

This comprehensive implementation strategy provides everything you need to build an outstanding company feed with filters.

**Remember:**
- Follow the phases sequentially
- Test thoroughly
- Document well
- Polish details
- Think production

The key is not just completing the assessment—it's showcasing your ability to:
- Design clean architecture
- Write maintainable code
- Create delightful UX
- Think about production concerns
- Demonstrate attention to detail

**Good luck! Now go build something amazing! 🚀**

---

*Last Updated: October 6, 2025*
*Total Estimated Time: ~12 hours*
