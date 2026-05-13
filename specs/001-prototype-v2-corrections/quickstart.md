# Quickstart: Prototype V2 Correction Workflow

**Date**: 2026-05-13  
**Purpose**: Step-by-step guide to correct prototypes from audit to production-ready state

## Before You Start

1. ✅ **Constitution alignment**: Review VoiceRoom Constitution v1.0.0 (privacy-by-default, Bitrix-ready, no SPA, Bootstrap 5.3 + vr-* classes)
2. ✅ **Acceptance criteria**: Review spec.md for success criteria (P0 pages, 3-second clarity, semantic statuses, etc.)
3. ✅ **Data model**: Review data-model.md for page structure, status groups, filter model
4. ✅ **Branch**: Work on `feature/prototype-v2-review` branch
5. ✅ **Tools**: VS Code, browser DevTools (360, 768, 1024, 1440 px testing), WAVE accessibility checker

## Phase 1: Audit & Planning (1 developer, ~2 hours)

### Step 1: Audit All Pages

Open each file in `frontend-prototype/` in a browser:

**P0 Pages (Mandatory Full Audit)**:
- [ ] index.html
- [ ] register.html
- [ ] lk-dashboard.html
- [ ] lk-profile-edit.html
- [ ] lk-profile-visibility.html
- [ ] catalog.html
- [ ] profile-public.html

**Priority Pages (LK/Catalog/Search)**:
- [ ] lk-project.html, lk-projects.html
- [ ] lk-shortlist.html, lk-auditions.html, lk-tasks.html, lk-responses.html
- [ ] lk-activity.html, lk-notifications.html
- [ ] profile-*.html (various specialist profiles)

**Findings-Only Pages** (admin/legal):
- [ ] admin-*.html pages (note findings, corrections if trivial)
- [ ] legal-*.html pages (note findings, corrections if trivial)

### Step 2: For Each Page, Document

Create a checklist in `specs/001-prototype-v2-corrections/audit-findings.md`:

```markdown
### [page-name.html]

**Current Issues**:
- [ ] Overloaded layout? (tertiary actions visible, crowded?)
- [ ] Text density high? (paragraphs of explanatory text?)
- [ ] Unclear section purpose? (Would take >3 seconds to understand?)
- [ ] Navigation issues? (sidebar jumping, unclear state?)
- [ ] Missing inline help? (Users would struggle with form/filter purpose?)
- [ ] Status colors confusing? (No text labels, color-only?)
- [ ] Accessibility issues? (WAVE errors, WCAG AA violations?)

**Findings**:
- [Issue 1]: [Description] → Correction: [Proposed fix]
- [Issue 2]: ...

**Priority**: P0 / Priority / Findings-only
**Complexity**: Simple / Medium / Complex
```

### Step 3: Prioritize Corrections

1. **P0 pages**: All corrections mandatory
2. **Priority pages**: Corrections should follow P0 patterns
3. **Findings-only pages**: Document issues, apply only trivial fixes

---

## Phase 2: Implement Corrections (Team, ~1-2 weeks)

### Correction Template for Each Page

For each page, apply corrections in this order:

#### A. Simplify Layout

1. **Remove tertiary actions**: Hide low-frequency actions in modals, dropdowns, or collapsed sections
2. **Group sections logically**: Related content together, clear visual hierarchy
3. **Reduce text**: Remove redundant explanations, shorten descriptions to <50 chars per section
4. **Add breathing room**: Increase padding/margins between sections (CSS: `margin: 2rem 0;`)
5. **Validation**: Ensure section purpose is clear within 3 seconds (ask colleague to glance)

**Example**: Before/After for lk-dashboard.html
```html
<!-- BEFORE: Cluttered -->
<section class="dashboard-widgets">
  <div class="widget">
    <h3>Recent Activity</h3>
    <p>Here are your recent projects, auditions, and messages. You can click on any item to view details...</p>
    <div class="activity-list"><!-- 10+ items --></div>
    <button>View all</button>
    <button>Export</button>
    <button>Filter</button>
  </div>
</section>

<!-- AFTER: Simplified -->
<section class="dashboard-widgets">
  <div class="widget">
    <h3>Recent Activity</h3>
    <div class="activity-list"><!-- 3 most recent items --></div>
    <a href="#" class="text-link">View all →</a>
  </div>
</section>
```

#### B. Stabilize Sidebar (LK pages only)

1. **Add `position: sticky; top: 0;`** to sidebar CSS (`.vr-lk-sidebar`)
2. **Ensure sidebar visible on all lk-*.html** pages
3. **Add active link highlighting**: Bold, underline, or background color on current page link
4. **Test at 768px**: Sidebar should collapse to hamburger menu

**CSS Addition**:
```css
.vr-lk-sidebar {
  position: sticky;
  top: 0;
  width: 250px;
  background: var(--color-bg-secondary);
  border-right: 1px solid var(--color-border);
}

.vr-lk-sidebar a.active {
  font-weight: bold;
  background: var(--color-bg-highlight);
}
```

#### C. Add Inline Help Text

1. **Identify confusing elements**: Forms, filters, buttons without clear purpose
2. **Add help text below/beside**: `<small class="text-muted">[Help text]</small>` (Bootstrap utility)
3. **Keep concise**: <50 characters, plain language
4. **Do NOT require hover**: Help text always visible (accessible)

**Example**:
```html
<label for="voice_type">Voice Type</label>
<select id="voice_type"><!-- options --></select>
<small class="text-muted">Select your primary vocal range for accurate matching</small>
```

#### D. Implement Semantic Status Groups

1. **Replace old colors** (if any): Find all status indicators (badges, labels, etc.)
2. **Apply semantic status HTML**:
```html
<span class="status status-success">
  <span class="status-icon">✓</span>
  <span class="status-text">Approved</span>
</span>
```

3. **Add CSS** (in `assets/css/tokens.css`):
```css
.status {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.25rem 0.75rem;
  border-radius: 0.25rem;
  font-size: 0.875rem;
  font-weight: 500;
}

.status-success { background: var(--color-success-bg); color: var(--color-success-text); }
.status-danger { background: var(--color-danger-bg); color: var(--color-danger-text); }
.status-warning { background: var(--color-warning-bg); color: var(--color-warning-text); }
.status-info { background: var(--color-info-bg); color: var(--color-info-text); }
.status-neutral { background: var(--color-neutral-bg); color: var(--color-neutral-text); }
```

#### E. Compact Filters (Catalog Pages)

1. **Group filters** into 3 sections (Professional, Project, Location)
2. **Use Bootstrap collapse** for secondary filters (hide extra options)
3. **Add filter chips** showing selected filters above results
4. **Test application speed**: Should apply in <2 seconds

**HTML**:
```html
<aside class="vr-catalog-filters">
  <div class="filter-group">
    <h4>Professional Specialization</h4>
    <!-- Checkboxes -->
  </div>
  <div class="filter-group">
    <h4>Project Filters</h4>
    <!-- Checkboxes (collapsible) -->
  </div>
  <div class="filter-group">
    <h4>Location & Availability</h4>
    <!-- Checkboxes -->
  </div>
  <button class="btn btn-primary btn-sm">Apply Filters</button>
</aside>
```

#### F. Compact Result Display

1. **Change specialist cards** to compact list rows
2. **Row shows**: Avatar, name, role, location, rate, availability indicator
3. **Expandable details**: Click row or chevron to expand full profile summary
4. **Test**: Results should fit 3-5 above the fold on desktop

**HTML**:
```html
<div class="specialist-list">
  <div class="specialist-row" data-expandable="true">
    <img class="specialist-avatar" src="..." alt="..." />
    <div class="specialist-info">
      <strong>Jane Doe</strong>
      <p>Voice Actor • Bass • Moscow</p>
    </div>
    <div class="specialist-rate">$50/hr</div>
    <span class="specialist-status status-success">Available</span>
    <button class="btn-expand" aria-expanded="false">→</button>
  </div>
  <!-- Details expand on click -->
</div>
```

#### G. Separate Own Profile from Specialist Card

1. **lk-profile-edit.html**: Show edit form with Save/Cancel buttons, validation, success messages
2. **profile-public.html**: Show read-only view, no edit affordances, limited data (public fields only)
3. **Test distinction**: Colleague should immediately recognize "can edit" vs. "can only view"

**Edit Affordances** (lk-profile-edit only):
```html
<button class="btn btn-primary">Save Changes</button>
<button class="btn btn-secondary">Cancel</button>
```

**View-Only Affordances** (profile-public only):
```html
<button class="btn btn-primary">Invite to Project</button>
<button class="btn btn-secondary">Send Message</button>
```

#### H. Add README & Markers

1. **Create README** in page folder (or inline comment):
```html
<!--
  README: lk-dashboard.html
  Purpose: LK entry point, task overview for logged-in users
  Entry point: After login, from lk-profile-edit, from any lk-* page (sidebar navigation)
  Scope: P0 page (mandatory acceptance scope)
  
  Prototype markers:
  - [PROTO] TODO: Placeholder widget content (replace with actual data)
  - [PROTO] Widget layout to be refined based on user testing
  
  Bitrix markers:
  - [BITRIX: bitrix:main.profile] User profile data component
  - [BITRIX: bitrix:main.dashboard] Dashboard widget system
  
  Constraints:
  - Sidebar must remain sticky on all lk-* pages
  - No edit affordances on this dashboard (editing happens on lk-profile-edit)
  - Must load within 2 seconds for Bitrix integration
-->
```

2. **Mark prototype-only elements**:
```html
<!-- [PROTO] TODO: Replace with real data from Bitrix user model -->
<div class="widget">
  <h3>Welcome, John Doe</h3>
  <p>Your professional role: Voice Actor</p>
</div>
```

3. **Mark Bitrix component boundaries**:
```html
<!-- [BITRIX: bitrix:main.register] Registration form component -->
<form id="registerForm">
  <!-- Form fields -->
</form>
```

#### I. Accessibility Testing

1. **Run WAVE** (wave.webaim.org or browser extension):
   - [ ] No contrast errors
   - [ ] No missing alt text
   - [ ] No missing labels on form fields
   - [ ] No color-only indicators (status badges have text)

2. **Keyboard navigation**: Tab through page, ensure focus visible
3. **Responsive**: Test at 360, 768, 1024, 1440 px

---

## Phase 3: Validation & Acceptance (1 developer, ~1 hour per P0 page)

### Validation Checklist per Page

```markdown
### [page-name.html] - Acceptance Checklist

**Simplification (FR-003)**:
- [ ] Only primary + secondary actions visible (tertiary hidden)
- [ ] Section purpose clear within 3 seconds (colleague glance test)
- [ ] No redundant text; descriptions <50 chars
- [ ] Visual hierarchy clear (font sizes, spacing, colors)

**Navigation (FR-004, LK pages only)**:
- [ ] Sidebar visible and sticky on this page
- [ ] Active link highlighted in sidebar
- [ ] No layout shift when sidebar scrolls
- [ ] Tested at 360, 768, 1024, 1440 px

**Help Text (FR-006)**:
- [ ] All form fields have labels + inline help (<50 chars)
- [ ] All unclear filters have help text
- [ ] Help text visible (not hover-only)

**Status Indicators (FR-010)**:
- [ ] All statuses use semantic groups (neutral, info, warning, success, danger)
- [ ] Text label + color marker on every status
- [ ] WAVE: No color-only contrast errors

**Profiles (FR-005, if applicable)**:
- [ ] Edit mode has Save/Cancel buttons (lk-profile-edit only)
- [ ] View mode has no edit affordances (profile-public only)
- [ ] Profile data properly scoped (public/private)

**Bitrix Readiness (FR-012, FR-013, FR-014)**:
- [ ] README present (inline or separate file)
- [ ] Prototype-only elements marked with [PROTO] comments
- [ ] Bitrix component boundaries marked with [BITRIX: component-name] comments

**Responsive (FR-015)**:
- [ ] 360px: Readable, no horizontal scroll
- [ ] 768px: Two-column layout works or sidebar collapsible
- [ ] 1024px: Full layout visible
- [ ] 1440px: Optimized spacing, no overflow

**Accessibility (Constitution)**:
- [ ] WAVE: 0 errors
- [ ] Keyboard navigation: Tab through all interactive elements
- [ ] Contrast: WCAG AA compliant (4.5:1 text, 3:1 UI)

**Overall**:
- [ ] Page is production-ready for Bitrix transition
- [ ] All acceptance criteria from spec.md met
- [ ] No regressions from previous state
```

### Sign-Off

Once all P0 pages pass acceptance:

1. Commit changes to `feature/prototype-v2-review`
2. Create pull request with checklist results
3. Request review from (project lead/designer)
4. After approval, proceed to `/speckit.tasks` for task generation

---

## Rollback Plan

If a correction causes regression:

1. **Git revert**: `git revert [commit-hash]` to undo specific change
2. **Re-audit**: Verify original issue vs. new regression
3. **Alternative fix**: Apply simpler correction
4. **Document**: Note decision in audit-findings.md

---

## Reference: Acceptance Criteria per Page

| Page | P0 | Key Criteria |
|------|----|----|
| index.html | ✅ | Hero section only; CTA clear; 1-2 paragraphs per section |
| register.html | ✅ | Form sections grouped; legal consents visible; validation inline |
| lk-dashboard.html | ✅ | Sidebar sticky; 3-5 dashboard widgets; right area minimized |
| lk-profile-edit.html | ✅ | Edit buttons visible; validation inline; save confirmation |
| lk-profile-visibility.html | ✅ | Toggle controls clear; privacy-by-default (all private initially) |
| catalog.html | ✅ | Filters: 3 groups (Prof, Project, Location); Results: compact list |
| profile-public.html | ✅ | No edit affordances; public data only; contact button prominent |

---

## Next Steps After Acceptance

1. **All P0 pages approved**: Run `/speckit.tasks` to generate implementation tasks
2. **Priority pages**: Apply same corrections iteratively
3. **Findings-only pages**: Document learnings for future phases
4. **Bitrix transition**: Use component boundary markers to guide PHP implementation