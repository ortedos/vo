# Feature Specification: Prototype V2 Corrections

**Feature Branch**: `feature/prototype-v2-review`

**Created**: 2026-05-13

**Status**: Ready for Planning

**Input**: User description: "Create specification for VoiceRoom Prototype V2 correction pass. Use docs/backlog/prototype-v2-review.md and VoiceRoom Constitution. Scope: - audit all prototype pages - simplify overloaded pages - reduce text density - keep stable LK sidebar navigation - separate own profile from found specialist card - add concise hints in catalog and work sections - revise terminology for roles and filters - make catalog filters more compact and systematic - change specialist results from bulky cards to compact list rows with expandable details - add careful color differentiation for candidate and response statuses - reduce visual load of dashboard right area - produce updated HTML prototypes before Bitrix programming Out of scope: - payments and invoices - production Bitrix PHP implementation - messenger integrations - full project recruitment implementation Deliver acceptance criteria for each affected prototype page."

## Clarifications

### Session 2026-05-13

- Q: Which prototype pages are in scope for the correction pass? → A: All pages in frontend-prototype/; P0 pages (index, register, lk-dashboard, lk-profile-edit, lk-profile-visibility, catalog, profile-public) are mandatory acceptance scope; LK/catalog/search pages are priority; admin/legal pages are findings-only unless fixes are trivial.
- Q: Which pages have priority in implementation order? → A: P0 pages first, then LK (dashboard, profile, projects), Catalog, Search — per MVP vertical delivery; admin/legal secondary unless critical fixes.
- Q: How should concise hints be implemented? → A: Inline help text below/beside elements (clear, accessible, not intrusive).
- Q: How should candidate and response statuses be visually differentiated? → A: Semantic status groups with text labels: neutral (found, shortlisted), info (invited, audition requested, audition submitted), warning (under review), success (approved), danger (rejected, declined). Every status must have text label and color marker for WCAG AA compliance.
- Q: How should catalog filters be grouped and organized? → A: Professional specialization (voice type, experience), Project filters (type, scope), Location & availability.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Simplify Overloaded Pages and Reduce Text Density (Priority: P1)

As a user navigating prototype pages, I want simplified layouts with reduced text to avoid confusion and focus on core actions, so that I can complete tasks more efficiently without visual overload.

**Why this priority**: Core usability improvement that affects all P0 pages and directly impacts user experience in the MVP vertical flow.

**Independent Test**: Tested by verifying acceptance criteria on each P0 page: index, register, lk-dashboard, lk-profile-edit, lk-profile-visibility, catalog, profile-public.

**Acceptance Scenarios**:

1. **Given** P0 pages (index, register, lk-dashboard, lk-profile-edit, lk-profile-visibility, catalog, profile-public), **When** reviewed for overload, **Then** each page contains only primary and secondary actions; tertiary or rarely-used actions are hidden or moved to modals/menus.
2. **Given** a simplified page layout, **When** I view the page, **Then** each section's purpose is clear within 3 seconds of viewing without reading help text.

---

### User Story 2 - Stabilize LK Sidebar Navigation and Separate Profile Views (Priority: P1)

As a logged-in user, I want consistent sidebar navigation in the personal cabinet and clear distinction between my own profile and specialist cards, so that I understand my location and can manage my data separately from browsing others.

**Why this priority**: Essential for navigation consistency and profile management in the MVP flow.

**Independent Test**: Tested by verifying sidebar persistence across LK pages and successful profile editing vs. viewing others' cards.

**Acceptance Scenarios**:

1. **Given** I'm in the LK dashboard, **When** I navigate to profile or projects, **Then** the left sidebar remains visible and active.
2. **Given** my own profile page, **When** I view it, **Then** edit options are available, unlike on a found specialist's card which shows only public info.

---

### User Story 3 - Enhance Catalog with Compact Filters and List Results (Priority: P2)

As a user searching for specialists, I want systematic, compact filters organized by Professional specialization, Project filters, and Location & availability, plus list-style results with expandable details, so that I can efficiently filter and browse without visual clutter.

**Why this priority**: Improves search usability, a key part of the private search step in MVP.

**Independent Test**: Tested by filter application speed and result browsing time.

**Acceptance Scenarios**:

1. **Given** the catalog page, **When** I apply filters, **Then** they are grouped into Professional specialization (voice type, experience), Project filters (type, scope), and Location & availability, applying in under 2 seconds.
2. **Given** search results, **When** I view them, **Then** they display as compact rows with expandable details, allowing more results to fit above the fold on desktop.

---

### User Story 4 - Add Hints, Revise Terminology, and Differentiate Statuses (Priority: P2)

As a user in catalog or work sections, I want inline help text, clear terminology, and semantic status grouping with text labels, so that I understand roles, filters, and candidate states without confusion.

**Why this priority**: Enhances clarity for roles and statuses in project and search flows per MVP compliance.

**Independent Test**: Tested by verifying acceptance criteria on catalog and work section pages.

**Acceptance Scenarios**:

1. **Given** a catalog filter on the updated page, **When** I view it, **Then** inline help text below/beside the element explains its purpose without requiring interaction.
2. **Given** candidate and response statuses on updated pages, **When** I view them, **Then** they are differentiated using semantic status groups: neutral (found, shortlisted), info (invited, audition requested, audition submitted), warning (under review), success (approved), danger (rejected, declined); each status has text label and color marker for WCAG AA compliance.

---

### User Story 5 - Reduce Dashboard Visual Load (Priority: P3)

As a user on the LK dashboard, I want a lighter right area with fewer blocks, so that I can focus on key actions without distraction.

**Why this priority**: Refines dashboard usability after core simplifications on P0 lk-dashboard page.

**Independent Test**: Tested by verifying visual simplification on lk-dashboard.html.

**Acceptance Scenarios**:

1. **Given** the lk-dashboard page, **When** I view the right area, **Then** widget count and visual complexity are reduced; remaining widgets are ranked by frequency of use.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST audit all pages in frontend-prototype/ for overload, text density, and clarity issues.
- **FR-002**: System MUST prioritize P0 pages for complete correction: index, register, lk-dashboard, lk-profile-edit, lk-profile-visibility, catalog, profile-public.
- **FR-003**: System MUST simplify P0 and priority pages by removing tertiary actions, clarifying section purpose, and reducing visual clutter.
- **FR-004**: System MUST maintain stable LK sidebar navigation across all personal cabinet pages (lk-*).
- **FR-005**: System MUST visually and structurally separate own profile editing (lk-profile-edit) from viewing found specialist cards (profile-public, search results).
- **FR-006**: System MUST add inline help text below/beside elements in catalog, search, and work sections for clarity.
- **FR-007**: System MUST revise terminology for roles and filters to user-friendly labels aligned with professional specializations (actors, translators, directors, sound engineers).
- **FR-008**: System MUST group catalog filters into three categories: Professional specialization (voice type, experience), Project filters (type, scope), Location & availability.
- **FR-009**: System MUST change specialist results to compact list rows with expandable details.
- **FR-010**: System MUST differentiate candidate and response statuses using semantic groups: neutral (found, shortlisted), info (invited, audition requested, audition submitted), warning (under review), success (approved), danger (rejected, declined); every status must have text label and color marker (WCAG AA compliant).
- **FR-011**: System MUST reduce visual load in lk-dashboard right area by minimizing widgets and prioritizing by frequency of use.
- **FR-012**: System MUST add README to every changed prototype explaining its purpose, scope, and link to lk-dashboard or public zone entry point.
- **FR-013**: System MUST mark prototype-only elements clearly (e.g., `<!-- TODO: Remove placeholder on Bitrix transition -->`).
- **FR-014**: System MUST mark future Bitrix component boundaries (e.g., `<!-- Bitrix Component: bitrix:main.register -->`).
- **FR-015**: System MUST produce updated HTML prototypes compliant with Bootstrap 5.3, vr-* classes, CSS variables, and vanilla JS (no SPA).
- **FR-016**: System MUST exclude payments, Bitrix PHP, messengers, and full recruitment from scope; admin/legal pages are findings-only unless fixes are trivial.

### Key Entities *(include if feature involves data)*

- **Prototype Page**: HTML files with layouts, text, and interactions.
- **Filter**: Search criteria for specialists (role, voice type, experience).
- **Status**: Candidate states using semantic groups: neutral (found, shortlisted), info (invited, audition requested, audition submitted), warning (under review), success (approved), danger (rejected, declined); each with text label and color marker.
- **Hint**: Short explanatory text for UI elements.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: All P0 pages (index, register, lk-dashboard, lk-profile-edit, lk-profile-visibility, catalog, profile-public) contain only primary and secondary actions; no tertiary actions visible by default.
- **SC-002**: Each P0 page section purpose is clear within 3 seconds of viewing without reading help text.
- **SC-003**: 100% of LK pages maintain consistent sidebar navigation and visual hierarchy.
- **SC-004**: lk-profile-edit and profile-public are visually and structurally distinct; edit affordances present only on own profile.
- **SC-005**: Catalog page filters are grouped into Professional specialization, Project filters, and Location & availability; filter application completes in under 2 seconds.
- **SC-006**: Search result pages display specialists as compact list rows with expandable details.
- **SC-007**: All status indicators use semantic groups (neutral, info, warning, success, danger) with text labels and color markers; 100% WCAG AA compliance.
- **SC-008**: Every changed prototype includes README explaining purpose, scope, and entry point.
- **SC-009**: Every changed prototype marks prototype-only elements with HTML comments.
- **SC-010**: Every changed prototype marks future Bitrix component boundaries with HTML comments.
- **SC-011**: All updated prototypes pass UI checks at 360, 768, 1024, and 1440 px widths.
- **SC-012**: P0 pages are production-ready for Bitrix transition; other corrections documented for future phases.

## Assumptions

- Existing prototype structure provides a solid base for corrections.
- Bootstrap 5.3 and vr-* classes are already implemented in current prototypes.
- No new backend data required; changes are frontend-only.
- User feedback from backlog review informs prioritization.