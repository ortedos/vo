# Contracts: Prototype V2 Corrections → Bitrix Integration

**Date**: 2026-05-13  
**Purpose**: Define interface contracts between corrected HTML prototypes and future Bitrix components

## Overview

These contracts specify the data models, API boundaries, and component interfaces required when translating corrected HTML prototypes into Bitrix D7 components.

**Note**: This is informational documentation for the Bitrix development phase. Prototypes themselves do NOT implement these contracts; they are markers for future PHP implementation.

---

## Component Contracts

### 1. User Registration Component

**Bitrix Path**: `/local/components/voiceroom/user.register/`

**Input Data**:
```php
[
  'FORM_ID' => 'voiceroom_register_form',
  'REQUIRED_CONSENTS' => ['terms', 'privacy', 'personal_data'],
  'ROLES' => ['Actor', 'Translator', 'Director', 'Sound Engineer'], // From highload block
]
```

**Output Events**:
- `OnUserRegister`: User created, consents logged
- `OnConsentAccepted`: Legal consent version recorded with timestamp
- `OnRegistrationError`: Validation failure or duplicate email

**Consent Recording**:
```php
// Store immutable consent record
$consentRecord = [
  'user_id' => $userId,
  'consent_type' => 'personal_data',
  'consent_version' => '1.0.0',
  'accepted_at' => date('c'),
  'ip_address' => $_SERVER['REMOTE_ADDR'],
];
// Insert into custom table, never delete
```

**Prototype Markers in register.html**:
```html
<!-- [BITRIX: bitrix:main.register] Registration form component -->
<!-- [BITRIX: voiceroom:consent.required] Required legal consents component -->
```

---

### 2. LK Dashboard Component

**Bitrix Path**: `/local/components/voiceroom/lk.dashboard/`

**Input Data**:
```php
[
  'USER_ID' => $userId,
  'SHOW_WIDGETS' => ['welcome', 'quick_actions', 'recent_activity'],
  'WIDGET_CONFIG' => [
    'recent_activity' => ['limit' => 3, 'types' => ['project', 'audition']],
  ],
]
```

**Output Data**:
```php
[
  'user_name' => 'Jane Doe',
  'user_role' => 'Voice Actor',
  'quick_actions' => [...],
  'recent_activity' => [...],
  'right_widgets' => [...], // Minimal set
]
```

**Prototype Markers in lk-dashboard.html**:
```html
<!-- [BITRIX: voiceroom:lk.dashboard] LK dashboard main component -->
<!-- [PROTO] TODO: Replace with $arResult data binding -->
```

---

### 3. Profile Edit Component

**Bitrix Path**: `/local/components/voiceroom/user.profile.edit/`

**Input Data**:
```php
[
  'USER_ID' => $userId, // Current user only
  'EDITABLE_FIELDS' => [
    'personal' => ['first_name', 'last_name', 'email', 'phone', 'city', 'timezone'],
    'professional' => ['role', 'specialization', 'experience_years', 'bio', ...],
  ],
]
```

**Business Rules**:
- Only own profile can be edited (enforce in component)
- Changes auto-saved or require explicit Save button
- Validation inline (email format, URLs, file size limits)

**Prototype Markers in lk-profile-edit.html**:
```html
<!-- [BITRIX: voiceroom:user.profile.edit] Profile editing component -->
<!-- [BITRIX: bitrix:main.file.input] File upload component (for demo) -->
```

---

### 4. Profile Visibility Component

**Bitrix Path**: `/local/components/voiceroom/user.profile.visibility/`

**Input Data**:
```php
[
  'USER_ID' => $userId,
  'VISIBILITY_OPTIONS' => [
    'profile_public' => true|false,
    'field_visibility' => [
      'email' => 'private',
      'phone' => 'private',
      'bio' => 'public',
      'demo' => 'public',
      'project_history' => 'private',
      'location' => 'public',
    ],
  ],
]
```

**Default State**: All private (privacy-by-default per constitution)

**Prototype Markers in lk-profile-visibility.html**:
```html
<!-- [BITRIX: voiceroom:user.profile.visibility] Profile visibility control component -->
```

---

### 5. Specialist Catalog Search Component

**Bitrix Path**: `/local/components/voiceroom/specialist.catalog/`

**Input Data** (filters):
```php
[
  'FILTER_PROFESSIONAL' => [
    'role' => ['Actor', 'Translator'],
    'voice_type' => ['Bass'],
    'experience_level' => ['5+ years'],
  ],
  'FILTER_PROJECT' => [
    'project_type' => ['Animated'],
    'budget_range' => ['min' => 100, 'max' => 5000],
  ],
  'FILTER_LOCATION' => [
    'city' => ['Moscow'],
    'timezone' => ['Europe/Moscow'],
  ],
  'LIMIT' => 20,
  'OFFSET' => 0,
]
```

**Output Data**:
```php
[
  'specialists' => [
    [
      'id' => 123,
      'name' => 'Jane Doe',
      'role' => 'Voice Actor',
      'specialization' => 'Bass',
      'location' => 'Moscow',
      'rate' => 50,
      'rate_unit' => 'hour', // or 'project', 'frame'
      'availability_status' => 'available',
      'avatar_url' => '...',
    ],
    // ... more
  ],
  'total_count' => 245,
  'pages' => 13,
]
```

**Prototype Markers in catalog.html**:
```html
<!-- [BITRIX: voiceroom:specialist.catalog] Specialist catalog search component -->
<!-- [BITRIX: voiceroom:specialist.filter.group] Filter group component -->
<!-- [BITRIX: voiceroom:specialist.result.list] Results list component -->
```

---

### 6. Public Specialist Card Component

**Bitrix Path**: `/local/components/voiceroom/specialist.profile.public/`

**Input Data**:
```php
[
  'USER_ID' => $specialistId,
  'CURRENT_USER_ID' => $currentUserId, // For permission checks
  'VISIBILITY_FIELDS' => $visibilitySettings, // From profile visibility component
]
```

**Business Rules**:
- Show only public fields
- No edit affordances (this is read-only)
- Contact/invitation button varies by user role
- Enforce privacy settings (don't show closed fields)

**Prototype Markers in profile-public.html**:
```html
<!-- [BITRIX: voiceroom:specialist.profile.public] Public specialist profile component -->
<!-- [BITRIX: voiceroom:specialist.contact.action] Contact/invitation button component -->
```

---

## Data Model Contracts

### Status Groups (Shared Across Components)

```php
$STATUS_GROUPS = [
  'neutral' => [
    'values' => ['found', 'shortlisted'],
    'css_class' => 'status-neutral',
    'color' => '#6c757d',
  ],
  'info' => [
    'values' => ['invited', 'audition_requested', 'audition_submitted'],
    'css_class' => 'status-info',
    'color' => '#0d6efd',
  ],
  'warning' => [
    'values' => ['under_review', 'pending'],
    'css_class' => 'status-warning',
    'color' => '#ffc107',
  ],
  'success' => [
    'values' => ['approved', 'hired', 'accepted'],
    'css_class' => 'status-success',
    'color' => '#198754',
  ],
  'danger' => [
    'values' => ['rejected', 'declined', 'not_selected'],
    'css_class' => 'status-danger',
    'color' => '#dc3545',
  ],
];
```

### Filter Model (Highload Block)

Filters are stored in a Bitrix Highload Block for easy admin management:

```php
// Table: HLB_SPECIALIST_FILTERS
[
  'ID' => 1,
  'CATEGORY' => 'professional', // 'professional', 'project', 'location'
  'FILTER_NAME' => 'voice_type',
  'FILTER_VALUES' => JSON::encode([
    ['id' => 'bass', 'label' => 'Bass'],
    ['id' => 'tenor', 'label' => 'Tenor'],
    // ...
  ]),
  'SORT' => 100,
]
```

---

## Migration Notes

When translating prototypes to Bitrix components:

1. **Replace [PROTO] comments** with actual data binding (`<?=$arResult['variable']?>`)
2. **Replace [BITRIX] comments** with Bitrix component calls (`<?$APPLICATION->IncludeComponent(...)?>`)
3. **Implement validation** matching acceptance criteria from spec.md
4. **Enforce privacy** and permission checks (see Privacy Principle in Constitution)
5. **Log consent records** immutably (never delete, only add new versions)
6. **Use CSS variables** (from tokens.css) for colors, spacing (maintainability)
7. **Test responsive** at 360, 768, 1024, 1440 px
8. **Verify accessibility** (WCAG AA compliance maintained)

---

## Future Enhancements (Out of Scope for MVP)

- [ ] Multi-language support (now English-only)
- [ ] Real-time notifications (now static)
- [ ] Payments/invoicing (explicitly excluded)
- [ ] Messenger integration (explicitly excluded)
- [ ] Full recruitment workflow (Phase 2+)
- [ ] Analytics dashboard (Phase 2+)