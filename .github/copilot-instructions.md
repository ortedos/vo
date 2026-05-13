Follow the project governance in `.specify/memory/constitution.md`.

For VoiceRoom, treat the constitution as the highest-priority project rule set.

Do not modify Bitrix core.
Do not place custom code outside `/local`.
Do not expose closed profile data.
Do not mix public and private zones.
Do not generate SPA architecture for MVP.
Do not bypass legal consent checks.
Use Bitrix-ready HTML, Bootstrap 5.3, custom CSS, `vr-*` classes and vanilla JS for prototypes.

<!-- SPECKIT START -->
## Current Feature Plan

**Feature**: Prototype V2 Corrections (HTML prototype audit & simplification)  
**Plan**: [specs/001-prototype-v2-corrections/plan.md](specs/001-prototype-v2-corrections/plan.md)  
**Spec**: [specs/001-prototype-v2-corrections/spec.md](specs/001-prototype-v2-corrections/spec.md)  
**Status**: Phase 1 Design Complete; Ready for Phase 2 (Task Generation)  

**Key Deliverables**:
- P0 pages simplified and stabilized (index, register, lk-dashboard, lk-profile-edit, lk-profile-visibility, catalog, profile-public)
- Semantic status groups with text labels (neutral, info, warning, success, danger)
- Compact catalog filters (Professional, Project, Location) and list-style results
- LK sidebar navigation stable and persistent
- README, prototype markers, and Bitrix component boundaries added to all corrected pages
- All changes WCAG AA accessible (360-1440px responsive)

**Related Documentation**:
- Research: [specs/001-prototype-v2-corrections/research.md](specs/001-prototype-v2-corrections/research.md)
- Data Model: [specs/001-prototype-v2-corrections/data-model.md](specs/001-prototype-v2-corrections/data-model.md)
- Quickstart Workflow: [specs/001-prototype-v2-corrections/quickstart.md](specs/001-prototype-v2-corrections/quickstart.md)
- Bitrix Contracts: [specs/001-prototype-v2-corrections/contracts/bitrix-components.md](specs/001-prototype-v2-corrections/contracts/bitrix-components.md)

<!-- SPECKIT END -->