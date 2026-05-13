# Research: Prototype V2 Corrections

**Date**: 2026-05-13  
**Scope**: Frontend prototype audit, simplification patterns, accessibility compliance

## Key Questions Resolved

### 1. Page Scope Definition

**Question**: Which pages must be corrected?  
**Decision**: All pages in frontend-prototype/ audited; P0 pages (index, register, lk-dashboard, lk-profile-edit, lk-profile-visibility, catalog, profile-public) are mandatory acceptance scope; LK/catalog/search pages follow; admin/legal pages are findings-only unless trivial fixes.  
**Rationale**: MVP vertical delivery requires P0 completeness before lower-priority pages; Bitrix transition depends on P0 stability.

### 2. Simplification Pattern

**Question**: How to reduce text density without losing clarity?  
**Decision**: Remove tertiary actions (hide in modals or collapsed menus); keep primary (core task) and secondary (related options) visible; ensure section purpose is clear within 3 seconds of viewing.  
**Rationale**: Cognitive load reduction improves usability; visual hierarchy and time-to-comprehension are key metrics.  
**Precedent**: Bootstrap 5.3 modal + collapse patterns align with library conventions.

### 3. Hint Implementation

**Question**: How to add inline help without intrusive popups?  
**Decision**: Inline help text placed below/beside form fields or filter labels; clear, concise (<50 chars), no hover dependency (hover inaccessible on mobile).  
**Rationale**: Always-visible, accessible-by-default approach follows WCAG AA best practices.  
**Precedent**: Bitrix UI patterns use inline labels and descriptions.

### 4. Status Grouping

**Question**: How to differentiate candidate/response statuses clearly?  
**Decision**: Semantic status groups with text labels and color markers:
- neutral: found, shortlisted (gray/default)
- info: invited, audition requested, audition submitted (blue)
- warning: under review (orange/yellow)
- success: approved (green)
- danger: rejected, declined (red)

**Rationale**: Semantic colors + text labels meet WCAG AA compliance (no color-only dependency); semantic grouping aids comprehension across cultures.  
**Precedent**: Bootstrap 5.3 color semantics (danger, success, info, warning); Bitrix status conventions.

### 5. Filter Grouping

**Question**: How to organize catalog filters systematically?  
**Decision**: Three filter groups in order:
1. Professional specialization: voice type, experience level, educational background
2. Project filters: project type, scope/duration, budget range
3. Location & availability: city/region, timezone, work schedule flexibility

**Rationale**: Filters grouped by user mental model (who → what → when/where); reduces cognitive load; matches search patterns in backlog.  
**Precedent**: Professional platforms (LinkedIn, Behance) use similar grouping.

### 6. Result Display Format

**Question**: Bulky specialist cards vs. compact list format?  
**Decision**: Compact list format with expandable details:
- Compact row shows: name, primary role/specialization, location, rate, quick availability indicator
- Expandable details reveal: full profile summary, demo links, project history, contact options
- Reduces initial page load perception; allows more results above the fold

**Rationale**: Users scan for matches before deep-diving; compact format improves scanning speed and page balance.  
**Precedent**: Job search sites (Indeed, LinkedIn) use compact list formats for efficiency.

### 7. LK Navigation Stability

**Question**: How to maintain LK sidebar stability across page transitions?  
**Decision**: Sidebar remains fixed (sticky) on all lk-*.html pages; only main content area changes; clear visual feedback (active menu item highlighting).  
**Rationale**: Consistent spatial location (left) anchors user orientation; prevents "jumping" that confuses navigation.  
**Precedent**: Dashboard patterns in Bitrix admin and modern CMS platforms.

### 8. Profile Editing vs. Viewing

**Question**: How to distinguish own profile from specialist card?  
**Decision**: 
- lk-profile-edit.html: Full edit form, save/cancel buttons, validation messages, profile visibility controls
- profile-public.html: Read-only view, no edit affordances, public data only, contact/invitation actions

**Rationale**: Clear affordance differences prevent accidental data leaks; edit/view separation aligns with permission model.  
**Precedent**: CMS user profile editing patterns.

## Best Practices Applied

- **Bootstrap 5.3**: Modals, collapse, color semantics, responsive grid
- **Accessibility (WCAG AA)**: Color + text labels, semantic HTML, keyboard navigation
- **Prototype Discipline**: Bitrix component markers, README documentation, prototype-only comments
- **CSS Variables**: Color tokens (status.danger, status.success, etc.) for maintainability
- **Vanilla JS**: Minimal dependencies; filter logic, expand/collapse, form validation in app.js

## Dependencies & Constraints

- **No new dependencies**: Bootstrap 5.3 already in place; no framework upgrades needed
- **No backend changes**: Frontend-only prototype corrections
- **No scope creep**: Payments, messengers, full recruitment explicitly excluded
- **Bitrix target**: All marked component boundaries must align with Bitrix module structure

## Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|-----------|
| Text reduction creates ambiguity | Users confused about tertiary actions | Inline hints + clear visual hierarchy + user testing |
| Semantic colors not universally accessible | Color-blind users miss meaning | Text labels + icons + patterns (not color-only) |
| Compact list format loses critical info | Users miss important details | Always show primary info in row; expandable details for secondary |
| LK sidebar CSS regression on mobile | Sidebar breaks on small screens | Mobile-first CSS; collapse sidebar on <768px, move to hamburger menu |
| Bitrix component markers become outdated | Transition to Bitrix fails | Clear boundary comments with component names; update during Bitrix phase |

## Open Questions (Resolved or Noted for Phase 2)

- ✅ Page scope: Clarified (P0 mandatory, others phased)
- ✅ Simplification metrics: Replaced with concrete criteria (3 seconds, visual hierarchy)
- ✅ Status model: Defined (5 semantic groups)
- ✅ Filter grouping: Defined (3 categories)
- ⏳ Bitrix migration timing: Deferred to Phase 2 (after prototype approval)
- ⏳ Multi-language support: Out of scope for MVP, noted for future

## Next Steps (Phase 1)

1. Create data-model.md: Page structure templates, status model schema, filter model schema
2. Create quickstart.md: Step-by-step prototype correction workflow
3. Create contracts/ directory (optional): Bitrix component contract definitions
4. Validate against constitution: Privacy checks, accessibility checks, MVP vertical flow alignment