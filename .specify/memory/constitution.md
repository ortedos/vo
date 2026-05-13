<!--
Sync Impact Report
Version change: none → 1.0.0
Modified principles: added MVP-first vertical delivery; added Bitrix-bound architecture; added Privacy and visibility by default; added Legal consent gates; added Prototype-to-Bitrix discipline; added Security and permissions; added Testing and acceptance
Added sections: Project Constraints; Workflow & Review
Removed sections: none
Templates reviewed: .specify/templates/plan-template.md ✅ aligned; .specify/templates/spec-template.md ✅ aligned; .specify/templates/tasks-template.md ✅ aligned
Follow-up TODOs: none
-->

# VoiceRoom / VoiceSync MVP Constitution

## Core Principles

### MVP-first vertical delivery
Every feature MUST be implemented as the simplest working vertical flow and only improved after the full scenario works end-to-end.
The mandated delivery path is: registration → legal consents → profile → publication → public card → private search → project → project role → short-list → audition link → candidate status.
Any design that delays a complete vertical path in favor of partial horizontal coverage MUST be rejected until the MVP vertical slice is validated.

### Bitrix-bound architecture
1C-Битрикс is the source of truth for CMS, users, authentication, admin, public pages, SMTP, highload blocks, and content sections.
VoiceRoom custom business logic MUST live in `/local` only; Bitrix core MUST never be modified.
New project parts MUST prefer D7, ORM, MVC, controllers, services, dependency injection / service locator, a thin `init.php`, separated event handlers, and `/local/js` extensions.

### Privacy and visibility by default
Public pages MUST never render closed data.
Public catalog entries and public profile cards MAY show only public profiles and fields explicitly allowed by user visibility settings.
Email, phone, closed demo, internal comments, project history, and candidate statuses MUST NOT be shown publicly.
Contacts MUST be closed by default unless users explicitly opt in to public exposure.

### Legal consent gates
Registration MUST require active consent to terms, privacy policy, and personal data processing.
Profile publication MUST require explicit publication consent and public data dissemination consent.
Public demo or portfolio publication MUST require demo/portfolio publication consent and explicit external link consent.
Legal text versions MUST be immutable once accepted; new wording requires a new version record.
Consent history MUST be preserved and MUST NOT be deleted.

### Prototype-to-Bitrix discipline
HTML prototypes MUST be Bitrix-ready and not throwaway pages.
The frontend stack MUST use Bootstrap 5.3, custom CSS, `vr-*` classes, CSS variables, and vanilla JavaScript; no SPA architecture for MVP.
Public and private zones MUST remain separated.
A hero section is allowed only on the home page.
Prototype-only elements MUST be marked clearly.
Every prototype MUST include relevant UI states, accessibility basics, README documentation, and future component boundaries.

### Security and permissions
Every action MUST check authentication, authorization, and entity context before execution.
Business roles, Bitrix groups, organization roles, project roles, and candidate context MUST remain separate.
User-provided HTML MUST be sanitized.
Direct SQL access is allowed only with explicit technical justification, validated input, and strict access checks.

### Testing and acceptance
Every specification and plan MUST include acceptance scenarios, permission checks, privacy checks, legal consent checks, and rollback or failure behavior.
UI work MUST be verified at 360, 768, 1024, and 1440 px viewport widths.
Before release, the main vertical scenario and related regression scenarios MUST be run and validated.

## Project Constraints

- VoiceRoom custom logic MUST be confined to `/local`; Bitrix core files MUST remain unchanged.
- Public pages MUST never mix with private pages or closed data.
- Prototype artifacts MUST be production-oriented and include README guidance for transition to Bitrix.
- Legal consent tracking MUST be auditable, versioned, and immutable.
- All features MUST be built with privacy-by-default as the baseline.

## Workflow & Review

- This constitution HAS priority over individual feature prompts unless explicitly amended.
- Any feature plan that violates the constitution MUST stop at the Constitution Check unless the violation is explicitly justified and approved.
- Specs, plans, tasks, README, and agent guidance MUST be synchronized when principles change.
- Feature documentation MUST include a Constitution Check before Phase 0 research and again after Phase 1 design.
- Compliance review MUST verify privacy, legal consent, Bitrix architecture, security, and vertical MVP discipline.

## Governance

- Constitution amendments require semantic versioning.
- MAJOR version bumps apply when governance or principle definitions change incompatibly.
- MINOR version bumps apply when a principle or mandatory guidance is added or materially expanded.
- PATCH version bumps apply for wording clarifications, typo fixes, or non-semantic refinements.
- All updates to this constitution MUST be reflected in related templates, workflows, and guidance.

**Version**: 1.0.0 | **Ratified**: 2026-05-13 | **Last Amended**: 2026-05-13
