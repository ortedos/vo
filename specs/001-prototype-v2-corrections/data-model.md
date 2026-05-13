# Data Model & Structure: Prototype V2 Corrections

**Date**: 2026-05-13  
**Scope**: Page structure templates, status grouping model, filter model, UI state definitions

## Page Structure Templates

### P0 Core Pages

#### 1. index.html (Home Page)
**Purpose**: Public landing page  
**Zones**: 
- Hero section (permitted only on this page per constitution)
- Call-to-action for registration/login
- Feature overview
- Footer

**Validation Rules**:
- Only ONE hero section
- CTA buttons must be distinct (primary vs. secondary)
- Text density check: max 2 paragraphs per section
- Mobile responsive: hero scales to 100vh on desktop, 60vh on mobile

---

#### 2. register.html (Registration)
**Purpose**: User registration form  
**Entities**:
- First name (required)
- Last name (required)
- Email (required, unique)
- Password (required, strength indicator)
- Professional role (required, select from predefined list)
- Terms acceptance checkbox (required)
- Privacy policy acceptance checkbox (required)
- Personal data consent checkbox (required)

**Validation Rules**:
- Form sections grouped logically (personal info, role, legal consents)
- Inline validation for email format, password strength
- Legal consent checkboxes visible and clear (not hidden)
- Submit button disabled until all required fields + consents checked

**State Transitions**:
- Initial: Empty form, submit disabled
- Filling: Progressive enable/disable of submit button
- Submitted: Loading indicator, disable form inputs
- Success: Redirect to lk-dashboard or onboarding
- Error: Show error messages inline, preserve form data

---

#### 3. lk-dashboard.html (Personal Cabinet Dashboard)
**Purpose**: LK entry point, task overview  
**Layout**:
- Left: Sidebar navigation (fixed, sticky)
- Main: Dashboard widgets (welcome, quick stats, recent activity, calls-to-action)
- Right: Reduced widget area (fewer, higher-frequency widgets)

**Sidebar Structure** (fixed across all lk-* pages):
- User avatar + name
- Navigation links: Dashboard, Profile, Projects, Search, Shortlist, Auditions, Settings
- Active link highlighting
- Sign-out link at bottom

**Main Area Widgets** (simplified, reduced):
- Welcome card (name, professional role)
- Quick actions (complete profile, add demo, search for projects)
- Recent activity (last 3 projects, last 3 auditions)

**Right Area Widgets** (minimal, ranked by frequency):
- Messages count (if applicable)
- Notifications summary
- Next audition/project deadline

**Validation Rules**:
- Sidebar visible and active on all lk-* pages (no jumping)
- Dashboard widgets must load progressively (no blocking)
- Right area widgets ranked by engagement (remove low-use widgets)

---

#### 4. lk-profile-edit.html (Own Profile Editing)
**Purpose**: Logged-in user edits own profile  
**Layout**: Same as lk-dashboard (left sidebar + main content area)  
**Entities**:
- Personal info section (name, email, phone, city, timezone)
- Professional section (role, specialization, experience years, bio, education, external links)
- Demo section (upload demo, set visibility, external portfolio links)
- Contact visibility settings (email visible, phone visible, etc.)
- Delete account option (at bottom, secondary styling)

**Validation Rules**:
- Edit mode has Save/Cancel buttons visible
- Form fields clearly marked as required/optional
- Inline validation for email, URLs, file uploads
- Unsaved changes warning (optional but recommended)
- Save success notification
- Edit affordances visible ONLY on own profile (not on profile-public)

---

#### 5. lk-profile-visibility.html (Visibility Toggle Page)
**Purpose**: User controls which profile fields are public  
**Entities**:
- Profile section visibility toggle (on/off = public/private)
- Field-level visibility toggles:
  - Name (always public if profile is public)
  - Email (public/private)
  - Phone (public/private)
  - Bio (public/private)
  - Demo/portfolio (public/private)
  - Project history (public/private)
  - Location (public/private)

**Validation Rules**:
- Toggles must be clear (on/off, not confusing checkboxes)
- Help text explains what "public" means (visible to catalog viewers, project creators)
- Save button confirms changes
- Default: All fields private (privacy-by-default per constitution)

---

#### 6. catalog.html (Specialist Search)
**Purpose**: Private search for specialists (logged-in users only)  
**Layout**:
- Left: Compact filter panel (sticky on desktop, collapsible on mobile)
- Main: Compact list results with expandable details

**Filter Panel Structure**:

**Section 1: Professional Specialization**
- Role (multi-select): Actor (voice), Translator, Director, Sound Engineer, etc.
- Voice type (if Actor selected): Bass, Tenor, Soprano, Mezzo-soprano, etc.
- Experience level: 1-3 years, 3-5 years, 5+ years
- Education: With formal training, Self-taught, etc.

**Section 2: Project Filters**
- Project type: Animated film, Documentary, Game, etc.
- Project scope: 1-day job, 1-week project, Long-term collaboration
- Budget range: Slider from min to max

**Section 3: Location & Availability**
- City/region: Multi-select or autocomplete
- Timezone: Select timezone
- Availability: Available now, Available in 1 week, Available in 1 month

**Validation Rules**:
- Filters grouped visually (use Bootstrap collapse for secondary filters if needed)
- Filter application in <2 seconds (client-side filtering or AJAX)
- Selected filters shown as chips/tags above results
- Clear filters button visible

**Search Results Format**:
- Compact list rows (one specialist per row)
- Row shows: Avatar, Name, Primary role + specialization, Location, Rate ($/hour or per project), Availability indicator
- Expandable row shows: Bio, Demo links, Project history, Contact/invitation button
- Status indicators (if applicable): "Recently active", "New to platform"

---

#### 7. profile-public.html (Public Specialist Card)
**Purpose**: Public view of specialist profile (read-only, limited data)  
**Data Shown** (only if user marked as public + fields marked as public):
- Avatar, name, primary role
- Bio (public bio only)
- Specialization (voice type, language pairs, etc.)
- Location
- Demo/portfolio (if public)
- Rate (if public)
- External links (Kinopoisk, professional sites)
- Project history (if public)
- Contact button (varies by user role: Invite, Message, etc.)

**Data Hidden**:
- Email, phone, closed demo, internal comments
- Project candidate statuses
- Private notes/feedback

**Validation Rules**:
- No edit affordances visible (unlike lk-profile-edit)
- Contact/invitation button prominent but context-aware
- Privacy badges (e.g., "Limited info shown" if user is semi-private)

---

## Status Grouping Model

### Semantic Status Groups

| Group | CSS Class | Colors | Text Label | Use Cases |
|-------|-----------|--------|------------|-----------|
| **Neutral** | `.status-neutral` | Gray (#6c757d) | "Found", "Shortlisted" | Initial screening states |
| **Info** | `.status-info` | Blue (#0d6efd) | "Invited", "Audition requested", "Audition submitted" | Communication/engagement states |
| **Warning** | `.status-warning` | Orange (#ffc107) | "Under review", "Pending decision" | In-progress states |
| **Success** | `.status-success` | Green (#198754) | "Approved", "Hired", "Accepted" | Positive completion states |
| **Danger** | `.status-danger` | Red (#dc3545) | "Rejected", "Declined", "Not selected" | Negative completion states |

### Usage Rules

- **Every status MUST have**:
  1. Text label (always visible, not color-only)
  2. Color marker (icon background, badge background, or border)
  3. Optional icon (✓, ✗, !, ⏳, etc.)
  
- **Example HTML**:
  ```html
  <div class="status status-success">
    <span class="status-icon">✓</span>
    <span class="status-text">Approved</span>
  </div>
  ```

---

## Filter Model

### Filter State Schema

```javascript
filters = {
  professional: {
    role: ["Actor", "Translator"],            // Multi-select
    voice_type: ["Bass", "Tenor"],             // Conditional (if Actor)
    experience_level: ["5+ years"],            // Single or multi
    education: ["With formal training"]
  },
  project: {
    project_type: ["Animated film", "Game"],
    project_scope: ["1-week project"],
    budget_range: {
      min: 100,
      max: 5000
    }
  },
  location: {
    city_region: ["Moscow", "Saint Petersburg"],
    timezone: ["Europe/Moscow"],
    availability: ["Available now"]
  }
}
```

### Filter UI Pattern

```html
<aside class="vr-catalog-filters">
  <div class="filter-group">
    <h3>Professional Specialization</h3>
    <label>
      <input type="checkbox" name="role" value="Actor" />
      Actor (Voice)
    </label>
    <!-- More checkboxes -->
  </div>
  
  <div class="filter-group">
    <h3>Project Filters</h3>
    <!-- Similar structure -->
  </div>
  
  <div class="filter-group">
    <h3>Location & Availability</h3>
    <!-- Similar structure -->
  </div>
  
  <button class="btn btn-primary btn-sm">Apply Filters</button>
  <button class="btn btn-link btn-sm">Clear</button>
</aside>
```

---

## UI State Definitions

### Form States

| State | Affordances | Styling | Behavior |
|-------|-------------|---------|----------|
| **Empty** | Submit disabled, help text visible | Muted colors | Page load |
| **Filling** | Input focus states clear, validation inline | Normal colors | User entering data |
| **Invalid** | Error messages, failed field highlighted | Red border + icon | User submits with errors |
| **Submitting** | Inputs disabled, loading spinner | Grayed out | Request in flight |
| **Success** | Success message, redirect or data reload | Green badge | Form accepted |
| **Error** | Error message, inputs re-enabled | Red message | Request failed |

### Navigation States

| State | Styling | Behavior |
|-------|---------|----------|
| **Active link** | Bold, underline, or background highlight | Indicates current page |
| **Hover** | Subtle background change | User can click |
| **Disabled link** | Grayed out, cursor not-allowed | User cannot navigate |

### Expandable Row States

| State | Icon | Behavior |
|-------|------|----------|
| **Collapsed** | Chevron right (→) | Click to expand |
| **Expanded** | Chevron down (↓) | Click to collapse |
| **Loading** | Spinner | Fetching details |

---

## Responsive Breakpoints

Per constitution (UI checks at 360, 768, 1024, 1440 px):

- **360px (mobile)**: Single-column, sidebar collapses to hamburger menu, full-width forms
- **768px (tablet)**: Two-column possible, sidebar visible, filters collapsible
- **1024px (desktop)**: Three-column (sidebar + main + right), full filter panel visible
- **1440px+ (large desktop)**: Optimized spacing, no horizontal scrolling

---

## Validation Rules Summary

- All P0 pages must pass 360, 768, 1024, 1440 px responsive checks
- All status indicators must have text label + color (WCAG AA compliant)
- All forms must have inline validation and clear error messaging
- All LK pages must have fixed sidebar (no layout shift)
- All public pages must exclude closed data (email, phone, private projects)
- All changed pages must include README and Bitrix component markers