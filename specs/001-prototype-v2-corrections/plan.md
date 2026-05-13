# Implementation Plan: Prototype V2 Corrections

**Branch**: `feature/prototype-v2-review` | **Date**: 2026-05-13 | **Spec**: specs/001-prototype-v2-corrections/spec.md

**Input**: Feature specification from `specs/001-prototype-v2-corrections/spec.md`

**Note**: This plan is output by `/speckit.plan` command. Execution workflow: Phase 0 (research.md) → Phase 1 (data-model.md, contracts/, quickstart.md) → Phase 2 (task generation via `/speckit.tasks`).

## Summary

Prototype V2 correction pass: audit and simplify all HTML prototype pages in frontend-prototype/ with priority on P0 pages (index, register, lk-dashboard, lk-profile-edit, lk-profile-visibility, catalog, profile-public) to reduce overload, improve clarity, and prepare for Bitrix component transition. Key improvements: stabilize LK sidebar navigation, separate own profile editing from specialist cards, add inline help text, implement semantic status groups (neutral, info, warning, success, danger) with text labels, group catalog filters systematically, and compact specialist result display.

## Summary

[Extract from feature spec: primary requirement + technical approach from research]

## Technical Context

**Language/Version**: HTML 5, CSS 3 (Bootstrap 5.3 + custom vr-* classes), JavaScript ES6 (vanilla, no framework)

**Primary Dependencies**: Bootstrap 5.3 (already implemented), Bitrix 1C template system (future integration target)

**Storage**: N/A — prototype-only, no backend storage changes

**Testing**: Manual UI testing at 360, 768, 1024, 1440 px viewports; accessibility compliance (WCAG AA for colors + text); user comprehension spot checks

**Target Platform**: Web browsers (desktop and mobile), future Bitrix CMS transition

**Project Type**: Frontend HTML prototype → Bitrix component migration

**Performance Goals**: Page load subjective perception (compact list format improves viewport usage); semantic status display (instant comprehension)

**Constraints**: 
- No SPA architecture per MVP discipline
- Public/private zone separation mandatory
- All prototype artifacts MUST be Bitrix-ready (include component boundary markers)
- No payments, Bitrix PHP, messengers, or full recruitment in scope

**Scale/Scope**: 7 P0 pages + LK/catalog/search priority pages + findings-only for admin/legal (~40 total HTML files in frontend-prototype/)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

[Gates determined based on constitution file]

### Prototype-to-Bitrix Discipline ✅ PASS
- [x] Prototypes are designed as Bitrix-ready (not throwaway)
- [x] Frontend stack is Bootstrap 5.3 + custom CSS + vr-* classes + vanilla JS (no SPA)
- [x] Public and private zones are separated
- [x] Hero section limited to home page (index.html only)
- [x] 001-prototype-v2-corrections/
├── spec.md              # Feature specification ✅
├── plan.md              # This file (Phase 0-1 output)
├── research.md          # Phase 0 output (findings & best practices)
├── data-model.md        # Phase 1 output (page structure, status model, filter model)
├── quickstart.md        # Phase 1 output (prototype audit & correction workflow)
├── contracts/           # Phase 1 output (future: Bitrix component contracts)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (frontend prototypes)

```text
frontend-prototype/
├── index.html                      # P0: Home page (hero allowed here)
├── register.html                   # P0: Registration
├── lk-dashboard.html               # P0: LK dashboard (simplified right area)
├── lk-profile-edit.html            # P0: LK own profile editing (with edit controls)
├── lk-profile-visibility.html      # P0: LK profile visibility toggles
├── catalog.html                    # P0: Specialist catalog (compact filters + list results)
├── profile-public.html             # P0: Public specialist card (read-only)
├── lk-profile-demo.html            # Priority: LK demo/portfolio section
├── lk-project.html                 # Priority: LK project detail page
├── lk-projects.html                # Priority: LK projects list
├── lk-shortlist.html               # Priority: LK shortlist
├── [other-lk-*.html]               # Priority: LK work pages
├── [admin-*.html]                  # Findings-only (no mandatory changes)
├── [legal-*.html]                  # Findings-only (no mandatory changes)
├── assets/
│   ├── css/
│   │   ├── base.css                # Contains vr-* classes
│   │   ├── components.css          # Component styles (buttons, forms, etc.)
│   │   ├── layout.css              # Grid and layout
│   │   ├── pages.css               # Page-specific styles
│   │   └── tokens.css              # CSS variables for colors, spacing
│   ├── js/
│   │   ├── app.js                  # Main JS logic
│   │   ├── filters.js              # Catalog filter logic
│   │   └── forms.js                # Form handling
│   └── img/                        # Images and icons
└── README.md                       # Prototype status and Bitrix transition guide
```

**Structure Decision**: 
- P0 pages are complete corrections with full acceptance testing
- Priority pages (LK work sections, catalog variants) follow P0 patterns but are phased after P0 completion
- Admin/legal pages are audited for findings only; corrections applied only if trivial or block P0 pages
- All changed pages include README, prototype-only markers, and Bitrix component boundaries
- Assets (CSS, JS) are shared across all pages via vr-* class system
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)
<!--
  ACTION REQUIRED: Replace the placeholder tree below with the concrete layout
  for this feature. Delete unused options and expand the chosen structure with
  real paths (e.g., apps/admin, packages/something). The delivered plan must
  not include Option labels.
-->

```text
# [REMOVE IF UNUSED] Option 1: Single project (DEFAULT)
src/
├── models/
├── services/
├── cli/
└── lib/

tests/
├── contract/
├── integration/
└── unit/

# [REMOVE IF UNUSED] Option 2: Web application (when "frontend" + "backend" detected)
backend/
├── src/
│   ├── models/
│   ├── services/
│   └── api/
└── tests/

frontend/
├── src/
│   ├── components/
│   ├── pages/
│   └── services/
└── tests/

# [REMOVE IF UNUSED] Option 3: Mobile + API (when "iOS/Android" detected)
api/
└── [same as backend above]

ios/ or android/
└── [platform-specific structure: feature modules, UI flows, platform tests]
```

**Structure Decision**: [Document the selected structure and reference the real
directories captured above]

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |
