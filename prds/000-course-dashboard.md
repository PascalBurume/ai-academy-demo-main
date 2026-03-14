# Product Requirements Document: AI Academy Courses Overview Page

## 1. Document Information
- **Document Title**: Courses Overview Page Requirements
- **Version**: 1.0
- **Date**: May 22, 2025
- **Author**: Product Management Team

## 2. Overview

### 2.1 Purpose
This document outlines the requirements for implementing a comprehensive Courses Overview page for the AI Academy platform. This page will serve as the central hub for users to discover, filter, and interact with the course catalog based on their roles (student, mentor, or administrator).

### 2.2 Background
AI Academy currently offers course listing and enrollment capabilities, but lacks a robust overview page that follows industry best practices for content discovery and management. This feature will enhance the user experience by providing a standardized interface consistent with leading educational platforms.

### 2.3 Scope
The Courses Overview page will provide role-appropriate views and functionality for browsing, searching, filtering, and basic course management. It does not include the actual course content delivery or creation tools.

## 3. User Personas and Needs

### 3.1 Students
**Primary needs:**
- Discover relevant AI courses quickly
- Filter courses based on personal interests and skill level
- Track enrollment status and progress
- Access course details before committing
- See recommendations based on profile and history

### 3.2 Mentors
**Primary needs:**
- View courses they are teaching
- Monitor enrollment numbers
- Access course management options
- See student progress metrics
- Identify courses needing updates or attention

### 3.3 Administrators
**Primary needs:**
- View comprehensive course catalog
- Access analytics on course performance
- Manage course visibility and status
- Oversee mentor assignments
- Apply administrative actions to courses

## 4. User Stories

### 4.1 Student User Stories

1. **Course Discovery**
   - As a student, I want to browse all available courses so I can discover learning opportunities.
   - As a student, I want to filter courses by category, difficulty level, and duration so I can find courses that match my needs.
   - As a student, I want to search for courses by keyword so I can quickly find specific topics.
   - As a student, I want to sort courses by popularity, recency, or rating so I can identify quality content.

2. **Course Information**
   - As a student, I want to see a course card with key information (title, brief description, mentor, duration) so I can quickly assess relevance.
   - As a student, I want to see the enrollment status of each course so I know which ones I've joined.
   - As a student, I want to see my progress percentage on enrolled courses so I can track my learning journey.

3. **Course Interaction**
   - As a student, I want to bookmark courses for later review so I can build a learning wishlist.
   - As a student, I want to see recommended courses based on my profile and history so I can discover relevant content.
   - As a student, I want to continue where I left off in enrolled courses with a single click.

### 4.2 Mentor User Stories

1. **Course Management**
   - As a mentor, I want to see all courses I'm teaching so I can manage my responsibilities.
   - As a mentor, I want to see enrollment statistics for my courses so I can gauge interest.
   - As a mentor, I want to filter between active, upcoming, and archived courses so I can focus on current priorities.

2. **Student Oversight**
   - As a mentor, I want to see aggregate progress metrics for students in my courses so I can identify potential issues.
   - As a mentor, I want to see recent activity in my courses so I can stay informed of student engagement.

3. **Course Administration**
   - As a mentor, I want to access edit options for my courses so I can make updates.
   - As a mentor, I want to preview how my courses appear to students so I can ensure correct presentation.

### 4.3 Administrator User Stories

1. **Catalog Management**
   - As an admin, I want to see all courses regardless of status so I can manage the entire catalog.
   - As an admin, I want to filter courses by status, mentor, category, or performance metrics so I can analyze different segments.
   - As an admin, I want to bulk-select courses to apply common actions so I can efficiently manage the catalog.

2. **Performance Analysis**
   - As an admin, I want to see key performance indicators for each course so I can evaluate effectiveness.
   - As an admin, I want to identify underperforming or highly successful courses so I can take appropriate actions.

3. **Administrative Actions**
   - As an admin, I want to change course visibility or status so I can control the user-facing catalog.
   - As an admin, I want to reassign courses to different mentors when necessary.
   - As an admin, I want to feature select courses on the overview page so I can highlight important content.

## 5. Functional Requirements

### 5.1 Core Functionality

1. **Course Listing and Display**
   - Grid and list view toggle options
   - Consistent course card design with:
     - Course thumbnail/image
     - Title and short description
     - Mentor name and image
     - Duration and difficulty level
     - Rating/reviews summary
     - Enrollment/progress status for current user
   - Pagination with configurable items per page
   - Empty state messaging when no courses match criteria

2. **Search and Filtering**
   - Global text search with typeahead suggestions
   - Multiple filter categories:
     - Course category/topic
     - Difficulty level
     - Duration
     - Mentor
     - Status (Published, Draft, Archived)
     - Enrollment status (for students)
   - Sort options:
     - Most popular
     - Newest first
     - Highest rated
     - Alphabetical
     - Relevance (for search results)
   - Filter persistence between sessions
   - Visual indicators for active filters
   - Filter summary with easy removal options

3. **Role-Based Views and Actions**
   - Student view:
     - Continue learning section for enrolled courses
     - Recommended courses section
     - Bookmark/wishlist functionality
   - Mentor view:
     - My Courses section with teaching assignments
     - Course performance metrics
     - Quick edit actions
   - Admin view:
     - Comprehensive catalog view
     - Bulk action capabilities
     - Featured course management
     - Status management controls

### 5.2 Technical Requirements

1. **Performance**
   - Page load time under 2 seconds
   - Lazy loading for course cards outside viewport
   - Efficient filtering without full page reloads
   - Caching strategy for course data

2. **Responsiveness**
   - Adaptive layout for desktop, tablet, and mobile
   - Grid layout automatically adjusts to screen size
   - Filters collapse to dropdown on mobile

3. **Accessibility**
   - WCAG 2.1 AA compliance
   - Keyboard navigation support
   - Screen reader compatibility
   - Proper contrast ratios for text and interactive elements

## 6. User Interface Requirements

### 6.1 Layout Structure

1. **Header Section**
   - Page title and description
   - View toggle (Grid/List)
   - Sort dropdown
   - Search bar

2. **Sidebar/Filter Panel**
   - Collapsible categories
   - Checkboxes for multi-select options
   - Range sliders for applicable filters
   - Filter count indicators
   - Clear filters button

3. **Main Content Area**
   - Role-specific sections (Continue Learning, Teaching, etc.)
   - Course grid/list with consistent card design
   - Pagination controls
   - Empty state messaging

### 6.2 Interactions

1. **Course Cards**
   - Hover effects to indicate interactivity
   - Click to navigate to course detail page
   - Action buttons for role-specific functions
   - Progress indicators for enrolled courses

2. **Filter Behavior**
   - Real-time updates when filters change
   - Count indicators showing matching results
   - Collapsible filter sections for space efficiency
   - Mobile-friendly filter drawer

## 7. Analytics Requirements

Capture the following data points:

1. **User Engagement**
   - Course impressions
   - Click-through rates
   - Time spent viewing course listings
   - Filter usage patterns

2. **Search Analytics**
   - Common search terms
   - Zero-result searches
   - Search abandonment rate
   - Search result selection patterns

3. **Course Performance**
   - View-to-enrollment conversion rates
   - Bookmark frequency
   - Comparative popularity metrics

## 8. Success Metrics

1. **Primary Metrics**
   - Increase in course discovery (unique courses viewed per session)
   - Improvement in course enrollment rates
   - Reduction in time to find relevant courses

2. **Secondary Metrics**
   - Increased student engagement with the course catalog
   - Improved mentor visibility into course performance
   - Reduced administrative time for catalog management

## 9. Future Considerations

1. **Potential Enhancements**
   - AI-powered course recommendations
   - Social sharing functionality
   - Course comparison tool
   - Advanced notification system for course updates
   - Integration with learning pathways and certification tracks

2. **Scalability Considerations**
   - Support for large course catalogs (1000+ courses)
   - Performance optimization for concurrent users
   - Internationalization support for global deployment

## 10. Implementation Notes

This feature should integrate with the existing architecture and leverage the current database schema. The implementation should follow the established component structure and utilize the existing authentication system for role-based access control.

The design should adhere to the platform's visual language while incorporating best practices from established learning management systems and content platforms.

## 11. Implementation Status (as of March 14, 2026)

### 11.1 Overview

The platform is in **early MVP stage**. Authentication (credentials, Google/GitHub OAuth) is fully functional. The Courses Overview page UI is largely complete, but the entire feature operates on **static mock data** from `src/lib/data/coursesData.ts` and uses a hardcoded `useUserMock()` hook rather than real session data. No course, enrollment, or profile update APIs exist. 17+ internal links point to routes that have not been created. There are zero automated tests.

**Overall completion: ~40% functional / ~65% visual.**

---

### 11.2 User Stories — Status

#### 11.2.1 Student User Stories

| # | User Story | Status | Notes |
|---|-----------|--------|-------|
| **Course Discovery** ||||
| 4.1.1a | Browse all available courses | ⚠️ Partial | UI works; data is 12 hardcoded mock courses, not from DB |
| 4.1.1b | Filter by category, level, duration | ✅ Fully implemented | Category (7), level (3), duration (3) filters all functional |
| 4.1.1c | Search courses by keyword | ✅ Fully implemented | Searches title, description, category, mentor name |
| 4.1.1d | Sort by popularity, recency, rating | ✅ Fully implemented | 4 sort options + conditional "relevance" |
| **Course Information** ||||
| 4.1.2a | Course card with key info | ✅ Fully implemented | Title, description, mentor, duration, level, rating, image |
| 4.1.2b | See enrollment status per course | ⚠️ Partial | Progress bars render, but data is hardcoded (3 enrolled courses) |
| 4.1.2c | See progress percentage on enrolled courses | ⚠️ Partial | Hardcoded 65%, 30%, 10% — not from real tracking |
| **Course Interaction** ||||
| 4.1.3a | Bookmark courses for later | ⚠️ Partial | Bookmark icon renders on card; no handler, no persistence |
| 4.1.3b | See recommended courses | ❌ Pending | No recommendation logic or UI section |
| 4.1.3c | Continue where I left off (one click) | ⚠️ Partial | "Continue" button renders on enrolled cards; links to non-existent `/courses/:id` |

#### 11.2.2 Mentor User Stories

| # | User Story | Status | Notes |
|---|-----------|--------|-------|
| **Course Management** ||||
| 4.2.1a | See all courses I'm teaching | ⚠️ Partial | Dashboard shows "3 courses, 45 students" — hardcoded text, not queried |
| 4.2.1b | See enrollment statistics | ⚠️ Partial | Mock counts only; no real aggregation |
| 4.2.1c | Filter active/upcoming/archived courses | ❌ Pending | No filter UI or backend for mentor course states |
| **Student Oversight** ||||
| 4.2.2a | See aggregate progress metrics | ❌ Pending | No progress schema or aggregation |
| 4.2.2b | See recent activity in my courses | ❌ Pending | No activity tracking |
| **Course Administration** ||||
| 4.2.3a | Access edit options for my courses | ❌ Pending | Links to `/courses/:id/manage` (route does not exist) |
| 4.2.3b | Preview how courses appear to students | ❌ Pending | No preview mechanism |

#### 11.2.3 Administrator User Stories

| # | User Story | Status | Notes |
|---|-----------|--------|-------|
| **Catalog Management** ||||
| 4.3.1a | See all courses regardless of status | ⚠️ Partial | Admin tabular view exists — renders mock data only |
| 4.3.1b | Filter by status, mentor, category, metrics | ⚠️ Partial | Category/level/duration filters exist; status and mentor filters missing |
| 4.3.1c | Bulk-select courses for actions | ❌ Pending | No checkbox UI or bulk-action toolbar |
| **Performance Analysis** ||||
| 4.3.2a | See KPIs for each course | ❌ Pending | Hardcoded stat cards (245 users, 12 courses, 18 mentors) |
| 4.3.2b | Identify under/over-performing courses | ❌ Pending | No ranking or analytics |
| **Administrative Actions** ||||
| 4.3.3a | Change course visibility/status | ❌ Pending | No status-change API or UI controls |
| 4.3.3b | Reassign courses to different mentors | ❌ Pending | No mentor assignment API |
| 4.3.3c | Feature select courses | ⚠️ Partial | `featured` flag in mock data renders a badge; no toggle UI |

---

### 11.3 Functional Requirements — Status

#### 5.1 Core Functionality

| Requirement | Status | Detail |
|-------------|--------|--------|
| **Grid/list view toggle** | ✅ Fully implemented | Toggle buttons in `CourseViewOptions`; grid uses responsive 1/2/3-col layout |
| **Course card design** | ✅ Fully implemented | Thumbnail, title, description, mentor, duration, level badge, rating stars, progress bar, featured badge |
| **Pagination** | ⚠️ Partial | Static HTML pagination controls render (prev, 1, 2, 3, next) but are **non-functional** — no page state, no slicing logic, all courses shown on one page |
| **Empty state messaging** | ✅ Fully implemented | "No courses match your current filters" with clear-filters CTA |
| **Text search** | ✅ Fully implemented | Filters across title, description, category, mentor name (case-insensitive) |
| **Category filter** | ✅ Fully implemented | 7 categories with checkboxes, multi-select OR logic |
| **Difficulty level filter** | ✅ Fully implemented | Beginner, Intermediate, Advanced |
| **Duration filter** | ✅ Fully implemented | Under 20h, 20–30h, Over 30h |
| **Mentor filter** | ❌ Pending | Not implemented in filter panel |
| **Status filter (Published/Draft/Archived)** | ❌ Pending | Not implemented; requires admin role-gating |
| **Enrollment status filter** | ✅ Fully implemented | "Only my enrolled courses" checkbox (student view) |
| **Sort options** | ✅ Fully implemented | Popularity, Newest, Highest Rated, Alphabetical (+Relevance when searching) |
| **Typeahead suggestions** | ❌ Pending | Search is plain text input — no autocomplete dropdown |
| **Filter persistence between sessions** | ❌ Pending | Filters reset on page reload; no URL params or localStorage |
| **Active filter indicators** | ⚠️ Partial | Active filter count badge and "Clear all" button work; individual removable filter tags missing |
| **Student: Continue Learning section** | ⚠️ Partial | Section renders with 3 hardcoded enrolled courses; not from real enrollment data |
| **Student: Recommended courses** | ❌ Pending | No recommendation section or logic |
| **Student: Bookmark/wishlist** | ⚠️ Partial | Visual button on card — no click handler, no persistence |
| **Mentor: My Courses section** | ⚠️ Partial | Teaching courses section in courses page uses `teachingCourses` mock array |
| **Mentor: Course performance metrics** | ❌ Pending | Hardcoded student counts only |
| **Mentor: Quick edit actions** | ❌ Pending | Links to non-existent routes |
| **Admin: Comprehensive catalog view** | ⚠️ Partial | Tabular view renders with mock data; no real data source |
| **Admin: Bulk action capabilities** | ❌ Pending | No selection mechanism |
| **Admin: Featured course management** | ⚠️ Partial | Badge renders from mock `featured` flag; no toggle control |
| **Admin: Status management controls** | ❌ Pending | No publish/archive controls |

#### 5.2 Technical Requirements

| Requirement | Status | Detail |
|-------------|--------|--------|
| Page load under 2 seconds | ✅ Fully implemented | Static mock data means near-instant render |
| Lazy loading for off-viewport cards | ❌ Pending | All cards render at once |
| Efficient filtering without page reloads | ✅ Fully implemented | Client-side filtering on state change |
| Caching strategy | ❌ Pending | No caching layer; data is static imports |
| Responsive layout (desktop/tablet/mobile) | ✅ Fully implemented | 1-col mobile, 2-col tablet, 3-col desktop |
| Filters collapse on mobile | ✅ Fully implemented | Hidden by default on `< lg`, toggle button to show |
| WCAG 2.1 AA compliance | ⚠️ Partial | Semantic HTML, some ARIA labels, `sr-only` text; no formal audit |
| Keyboard navigation | ⚠️ Partial | Standard focus behavior via native elements; no custom keyboard handling |
| Screen reader compatibility | ⚠️ Partial | ARIA labels on some elements; not tested with assistive technology |

---

### 11.4 Supporting System Status

These items are outside the PRD scope but directly affect whether PRD features can work end-to-end.

| System | Status | Detail |
|--------|--------|--------|
| **Authentication (credentials)** | ✅ Fully implemented | Email/password sign-in via NextAuth v5, bcrypt hashing |
| **Authentication (OAuth)** | ✅ Fully implemented | Google and GitHub providers configured |
| **JWT session with roles** | ✅ Fully implemented | `id`, `role`, `experience`, `bio` propagated in JWT and session |
| **Middleware route protection** | ✅ Fully implemented | `/dashboard`, `/profile`, `/admin/*`, `/mentor/*`, `/courses/manage/*` protected |
| **User registration API** | ✅ Fully implemented | `POST /api/auth/register` — missing email format and password length validation |
| **Courses page uses real session** | ❌ Pending | `courses/page.tsx` uses `useUserMock()` instead of `useSession()` |
| **Prisma Course schema** | ⚠️ Partial | Has `id`, `title`, `description`, `imageUrl`, `published`; missing `category`, `level`, `duration`, `rating`, `reviews`, `mentorId`, `featured`, `enrollmentCount`, `popularity` |
| **Course CRUD API** | ❌ Pending | No endpoints exist |
| **Enrollment API** | ❌ Pending | `UserCourse` table exists in schema but no API routes |
| **Profile update API** | ❌ Pending | Profile page submits to a `setTimeout` simulation |
| **Test suite** | ❌ Pending | Zero tests; no test runner configured |
| **Broken internal links** | 17+ | Dashboard, courses page, header, footer, and landing page link to non-existent routes |

---

### 11.5 Technical Decisions & Deviations

This subsection records decisions made during implementation that deviate from or extend the original PRD plan.

| Decision | Rationale |
|----------|-----------|
| **Mock data instead of DB integration** | The Prisma `Course` model lacks ~8 fields the UI requires (category, level, duration, rating, etc.). The UI was built first to validate the design; schema migration was deferred. |
| **`useUserMock()` instead of `useSession()`** | The courses page was developed before auth was fully wired. The mock hook let the team demo role-based views without requiring sign-in. This must be replaced before any real-data work. |
| **Static pagination controls (non-functional)** | HTML/CSS pagination was added to match the visual design. Functional pagination was deferred because all 12 mock courses fit on one page. Must be implemented when real data could exceed a single page. |
| **JWT strategy over database sessions** | Chosen for simplicity and performance. Avoids extra DB lookups on every request. Trade-off: token revocation requires short TTL or a blocklist. |
| **NextAuth v5 beta** | Selected for native App Router integration (`auth()` in server components). Stable v4 would require workarounds. Risk: beta API changes. |
| **SQLite for development** | Lightweight, zero-config. Sufficient for MVP; should be swapped for PostgreSQL before multi-user deployment. |
| **Single `CourseCard` component + inline dashboard variant** | `src/components/courses/CourseCard.tsx` is the canonical component. The dashboard page defines a simpler inline version for its summary cards. These should be unified. |
| **Tailwind CSS v4 + CVA for theming** | Provides dark/light mode via `next-themes` with utility classes. CVA handles component variants (Button). No custom CSS required. |
| **No state management library** | Feature scope doesn't yet justify Redux/Zustand. Local `useState` handles filters/sort; `useSession` handles auth state. Revisit if cross-page state needs emerge. |
| **Auth config duplication (`auth-options.ts`)** | `auth-options.ts` is dead code left from an earlier refactor. `auth-config.ts` is the sole active configuration. The dead file should be deleted. |

---

### 11.6 Next Steps (Priority Order)

The following list is ordered so that each item unblocks the items below it. A developer picking this up should work top-to-bottom.

1. **Extend the Prisma `Course` schema and run migration**
   Add `category`, `level`, `duration`, `rating`, `reviews`, `mentorId` (FK → User), `featured`, `enrollmentCount`, `popularity` to the `Course` model. Add a `progress` field to `UserCourse`. Run `npx prisma migrate dev`.

2. **Build Course CRUD API (`/api/courses`)**
   - `GET /api/courses` — list with filter/sort query params, paginated
   - `GET /api/courses/[id]` — single course detail
   - `POST /api/courses` — admin-only creation
   - `PATCH /api/courses/[id]` — admin/mentor update
   - `DELETE /api/courses/[id]` — admin-only deletion
   All endpoints must include server-side validation and role authorization.

3. **Build Enrollment API (`/api/courses/[id]/enroll`)**
   - `POST` to enroll the authenticated user (creates `UserCourse` row)
   - `DELETE` to unenroll
   - `GET /api/users/me/courses` to list the current user's enrollments

4. **Replace `useUserMock()` with `useSession()` on courses page**
   Remove the mock hook and wire the role-based views to the real session. This is a prerequisite for any real data to surface correctly.

5. **Replace mock data imports with API calls**
   Remove the `coursesData.ts` imports from `courses/page.tsx`. Fetch from the new `/api/courses` endpoint. Wire enrolled/teaching course sections to the enrollments API.

6. **Add server-side validation to registration**
   Enforce email format (regex) and password minimum length (≥ 8 chars) in `POST /api/auth/register`. Stop exposing `error.message` in responses.

7. **Build Profile Update API (`/api/users/profile`)**
   `PATCH` endpoint to persist name, bio, experience, and validated image URL. Replace the `setTimeout` simulation in `profile/page.tsx`.

8. **Implement functional pagination**
   Add page-state management in courses page. API should accept `page` and `limit` query params. Wire the existing pagination HTML to actual page navigation.

9. **Fix or remove broken internal links**
   Either create placeholder/coming-soon pages for the 17+ non-existent routes, or remove the links from dashboard, header, footer, and landing page.

10. **Delete `auth-options.ts`**
    It is dead code duplicating `auth-config.ts`. Removing it eliminates confusion.

11. **Unify the `CourseCard` component**
    Remove the inline course card definition in `dashboard/page.tsx` and reuse the canonical `src/components/courses/CourseCard.tsx`.

12. **Add test suite**
    Configure Vitest (or Jest). Write integration tests for: registration validation, auth middleware (unauthenticated + wrong-role), course API CRUD, enrollment API. Target at minimum: auth and API boundary tests.

13. **Implement bookmark/wishlist persistence**
    Add a `Bookmark` model (or a `UserCourse` flag) and wire the existing card button to toggle it.

14. **Add filter persistence**
    Sync filter state to URL query params so filters survive page reloads and can be shared via URL.

15. **Implement course detail page (`/courses/[id]`)**
    Server component that fetches a single course. Required before "Continue" and "View Details" buttons can work.

16. **Add lazy loading for course cards**
    Use `Intersection Observer` or a virtualization library to defer off-screen card rendering at scale.

17. **Build admin management pages**
    `/admin/users`, `/admin/courses`, `/admin/mentors` — these are linked from the dashboard and currently 404.

18. **Build mentor management pages**
    `/mentor/courses`, `/mentor/questions` — linked from the mentor dashboard.

19. **Add typeahead search suggestions**
    Debounced API call for autocomplete dropdown as the user types.

20. **Conduct WCAG 2.1 AA accessibility audit**
    Verify contrast ratios, keyboard navigation, screen reader compatibility. Fix any issues found.

21. **Implement analytics tracking (§7)**
    Course impressions, click-through rates, search analytics, performance metrics.
