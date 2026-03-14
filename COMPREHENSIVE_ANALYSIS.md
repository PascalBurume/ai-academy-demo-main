# AIAcademy — Comprehensive Repository Analysis

> **Analyzed**: March 14, 2026
> **Perspectives**: Software Architect · Software Developer · Product Manager

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [System Architecture Overview](#2-system-architecture-overview)
3. [Technology Stack](#3-technology-stack)
4. [Application Structure & File Map](#4-application-structure--file-map)
5. [Authentication & Authorization Deep Dive](#5-authentication--authorization-deep-dive)
6. [Database Schema Analysis](#6-database-schema-analysis)
7. [Routing & Page Architecture](#7-routing--page-architecture)
8. [Component Architecture](#8-component-architecture)
9. [Data Flow & State Management](#9-data-flow--state-management)
10. [User Flows & Product Features](#10-user-flows--product-features)
11. [Role-Based Experience Mapping](#11-role-based-experience-mapping)
12. [API Surface](#12-api-surface)
13. [Design Patterns & Code Quality](#13-design-patterns--code-quality)
14. [Technical Debt & Risk Register](#14-technical-debt--risk-register)
15. [Security Audit](#15-security-audit)
16. [Product Roadmap & Gap Analysis](#16-product-roadmap--gap-analysis)
17. [Recommendations](#17-recommendations)

---

## 1. Executive Summary

AIAcademy is an **AI engineering e-learning platform** built with Next.js 16 (App Router), NextAuth v5, Prisma (SQLite), and Tailwind CSS v4. The platform supports three user roles — **Student**, **Mentor**, and **Admin** — each with differentiated dashboard views, course interactions, and access controls.

The codebase is in **early MVP stage**: authentication flows are functional, role-based middleware is in place, and a rich course catalog UI exists. However, the course catalog operates entirely on **static mock data**, the profile update is simulated, and several dashboard links point to **non-existent routes**. No tests exist. The primary path forward is database integration and closing the gap between the UI's implied feature set and actual backend capabilities.

```mermaid
pie title Codebase Maturity Assessment
    "Implemented & Functional" : 35
    "Implemented with Mock Data" : 40
    "UI Shell Only (No Backend)" : 15
    "Not Started" : 10
```

---

## 2. System Architecture Overview

### 2.1 High-Level System Diagram

```mermaid
graph TB
    subgraph Client["Browser (Client)"]
        UI["React 19 UI<br/>Client Components"]
        RSC["React Server Components"]
    end

    subgraph NextApp["Next.js 16 Application"]
        MW["Middleware<br/>(Route Protection)"]
        AR["App Router"]
        API["API Route Handlers"]
        AUTH["NextAuth v5<br/>(JWT Strategy)"]
        SC["Server Components"]
    end

    subgraph Data["Data Layer"]
        PRISMA["Prisma ORM"]
        MOCK["Static Mock Data<br/>(coursesData.ts)"]
        DB[(SQLite Database)]
    end

    subgraph External["External Services"]
        GOOGLE["Google OAuth"]
        GITHUB["GitHub OAuth"]
    end

    UI -->|HTTP Requests| MW
    MW -->|Authenticate & Route| AR
    AR --> API
    AR --> SC
    API --> AUTH
    AUTH --> PRISMA
    AUTH --> GOOGLE
    AUTH --> GITHUB
    PRISMA --> DB
    SC --> MOCK
    SC --> PRISMA
    RSC --> SC

    style MOCK fill:#ff9800,stroke:#e65100,color:#000
    style DB fill:#4caf50,stroke:#1b5e20,color:#fff
```

### 2.2 Request Lifecycle

```mermaid
sequenceDiagram
    participant B as Browser
    participant MW as Middleware
    participant R as App Router
    participant P as Page/Component
    participant A as NextAuth
    participant DB as Prisma/SQLite

    B->>MW: HTTP Request
    MW->>MW: getToken() from JWT
    alt Protected Route & No Token
        MW-->>B: Redirect → /signin
    else Protected Route & Wrong Role
        MW-->>B: Redirect → /unauthorized
    else Allowed
        MW->>R: NextResponse.next()
    end
    R->>P: Render Page
    alt Server Component
        P->>A: auth() / getCurrentUser()
        A->>DB: Prisma Query
        DB-->>A: User Data
        A-->>P: Session
    else Client Component
        P->>A: useSession()
        A-->>P: Session (cached)
    end
    P-->>B: HTML/RSC Payload
```

---

## 3. Technology Stack

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| **Framework** | Next.js | 16.1.1 | App Router, SSR, API routes |
| **UI Library** | React | 19.2.3 | Component rendering |
| **Language** | TypeScript | 5.x | Type safety (strict mode) |
| **Auth** | NextAuth | 5.0.0-beta.28 | Authentication & session management |
| **ORM** | Prisma | 6.19.1 | Database access & schema management |
| **Database** | SQLite | — | Local persistent storage |
| **Styling** | Tailwind CSS | 4.x | Utility-first CSS |
| **Theming** | next-themes | 0.4.6 | Dark/light mode toggle |
| **CSS Utils** | class-variance-authority | 0.7.1 | Component variant styling |
| **CSS Utils** | clsx + tailwind-merge | 2.1.1 / 3.4.0 | Conditional class merging |
| **Crypto** | bcrypt | 6.0.0 | Password hashing |

### Dependency Diagram

```mermaid
graph LR
    subgraph Core
        NEXT["Next.js 16"]
        REACT["React 19"]
    end

    subgraph Auth
        NEXTAUTH["NextAuth v5 beta"]
        PRISMA_ADAPTER["@auth/prisma-adapter"]
        BCRYPT["bcrypt"]
    end

    subgraph Data
        PRISMA["@prisma/client"]
    end

    subgraph UI
        TAILWIND["Tailwind CSS 4"]
        CVA["class-variance-authority"]
        CLSX["clsx + tailwind-merge"]
        THEMES["next-themes"]
    end

    NEXT --> REACT
    NEXTAUTH --> PRISMA_ADAPTER
    NEXTAUTH --> BCRYPT
    PRISMA_ADAPTER --> PRISMA
    NEXT --> NEXTAUTH
    NEXT --> PRISMA
    NEXT --> TAILWIND
    CVA --> CLSX
```

---

## 4. Application Structure & File Map

```mermaid
graph TD
    ROOT["/ (root)"]

    ROOT --> SRC["src/"]
    ROOT --> PRISMA_DIR["prisma/"]
    ROOT --> PUBLIC["public/"]
    ROOT --> PRDS["prds/"]
    ROOT --> CONFIG["Config Files"]

    SRC --> APP["app/"]
    SRC --> COMPONENTS["components/"]
    SRC --> LIB["lib/"]
    SRC --> TYPES["types/"]

    APP --> LAYOUT["layout.tsx<br/>(Root Layout)"]
    APP --> PAGE_HOME["page.tsx<br/>(Landing Page)"]
    APP --> AUTH_GROUP["(auth)/<br/>Route Group"]
    APP --> API_DIR["api/"]
    APP --> COURSES["courses/"]
    APP --> DASHBOARD["dashboard/"]
    APP --> PROFILE["profile/"]
    APP --> UNAUTH["unauthorized/"]

    AUTH_GROUP --> SIGNIN["signin/page.tsx"]
    AUTH_GROUP --> SIGNUP["signup/page.tsx"]

    API_DIR --> AUTH_API["auth/"]
    AUTH_API --> NEXTAUTH_ROUTE["[...nextauth]/route.ts"]
    AUTH_API --> REGISTER["register/route.ts"]

    COMPONENTS --> AUTH_COMP["auth/"]
    COMPONENTS --> COURSE_COMP["courses/"]
    COMPONENTS --> LAYOUT_COMP["layout/"]
    COMPONENTS --> UI_COMP["ui/"]

    LIB --> UTILS["utils.ts"]
    LIB --> AUTH_LIB["auth/"]
    LIB --> DATA_LIB["data/"]

    style AUTH_GROUP fill:#e3f2fd,stroke:#1565c0
    style API_DIR fill:#fff3e0,stroke:#e65100
    style COMPONENTS fill:#e8f5e9,stroke:#2e7d32
    style LIB fill:#f3e5f5,stroke:#6a1b9a
```

### File Responsibilities

| File | Type | Rendering | Purpose |
|------|------|-----------|---------|
| `layout.tsx` | Server | SSR | Root layout with providers (Theme, Session, Header, Footer) |
| `page.tsx` | Server | SSR | Marketing landing page |
| `signin/page.tsx` | Client | CSR | Email/password + OAuth sign-in form |
| `signup/page.tsx` | Client | CSR | Registration form |
| `courses/page.tsx` | Client | CSR | Course catalog with filters (mock data) |
| `dashboard/page.tsx` | Server | SSR | Role-adaptive dashboard |
| `profile/page.tsx` | Client | CSR | Profile viewer/editor |
| `unauthorized/page.tsx` | Server | SSR | Access denied page |
| `api/auth/[...nextauth]/route.ts` | API | — | NextAuth route handler |
| `api/auth/register/route.ts` | API | — | User registration endpoint |

---

## 5. Authentication & Authorization Deep Dive

### 5.1 Authentication Architecture

```mermaid
graph TB
    subgraph Providers["Auth Providers"]
        CRED["Credentials<br/>(Email + Password)"]
        GOO["Google OAuth"]
        GH["GitHub OAuth"]
    end

    subgraph AuthCore["NextAuth v5 Core"]
        CONFIG["auth-config.ts<br/>(NextAuth instance)"]
        OPTIONS["auth-options.ts<br/>(Config object)"]
        ADAPTER["PrismaAdapter"]
    end

    subgraph Session["Session Strategy"]
        JWT["JWT Token"]
        CB_JWT["jwt() callback<br/>Adds: id, role, experience, bio"]
        CB_SESSION["session() callback<br/>Propagates token → session"]
    end

    subgraph Storage
        DB[(SQLite via Prisma)]
    end

    CRED --> CONFIG
    GOO --> CONFIG
    GH --> CONFIG
    CONFIG --> ADAPTER --> DB
    CONFIG --> CB_JWT --> JWT
    JWT --> CB_SESSION

    style OPTIONS fill:#ffcdd2,stroke:#c62828
```

### 5.2 Auth Configuration Duplication Issue

Two nearly identical auth configurations exist:

| File | Exports | Used By |
|------|---------|---------|
| `auth-config.ts` | `{ GET, POST, auth, signIn, signOut }` via `NextAuth()` | API route handler, server-side `auth()` calls |
| `auth-options.ts` | `authOptions` config object (type `NextAuthConfig`) | **Nothing** — unused export |

This is a **code duplication issue**: `auth-options.ts` is a vestigial copy. All runtime code uses `auth-config.ts`.

### 5.3 JWT Token Payload

```mermaid
graph LR
    subgraph JWT_Token["JWT Token Contents"]
        ID["id: string"]
        EMAIL["email: string"]
        NAME["name: string"]
        ROLE["role: UserRole<br/>(STUDENT | MENTOR | ADMIN)"]
        EXP["experience: string?"]
        BIO["bio: string?"]
    end
```

### 5.4 Middleware Protection Matrix

```mermaid
graph TD
    REQ["Incoming Request"] --> CHECK_PATH{"Path matches<br/>protected pattern?"}

    CHECK_PATH -->|No| ALLOW["✅ Allow"]
    CHECK_PATH -->|Yes| CHECK_TOKEN{"Has valid<br/>JWT token?"}

    CHECK_TOKEN -->|No| REDIRECT_SIGNIN["↩ Redirect /signin"]
    CHECK_TOKEN -->|Yes| CHECK_ADMIN{"Path starts<br/>with /admin?"}

    CHECK_ADMIN -->|Yes| IS_ADMIN{"role === ADMIN?"}
    IS_ADMIN -->|No| REDIRECT_UNAUTH["↩ Redirect /unauthorized"]
    IS_ADMIN -->|Yes| ALLOW

    CHECK_ADMIN -->|No| CHECK_MENTOR{"Path starts<br/>with /mentor?"}
    CHECK_MENTOR -->|Yes| IS_MENTOR_OR_ADMIN{"role === MENTOR<br/>or ADMIN?"}
    IS_MENTOR_OR_ADMIN -->|No| REDIRECT_UNAUTH
    IS_MENTOR_OR_ADMIN -->|Yes| ALLOW

    CHECK_MENTOR -->|No| ALLOW
```

**Middleware matcher patterns:**
- `/dashboard/:path*`
- `/profile/:path*`
- `/admin/:path*`
- `/mentor/:path*`
- `/courses/manage/:path*`

### 5.5 Registration Flow

```mermaid
sequenceDiagram
    participant U as User
    participant FE as Signup Page
    participant API as POST /api/auth/register
    participant DB as Prisma/SQLite

    U->>FE: Fill name, email, password, confirm
    FE->>FE: Validate passwords match & length ≥ 8
    FE->>API: POST { name, email, password }
    API->>API: Validate required fields present
    API->>DB: findUnique({ email })
    alt Email exists
        DB-->>API: User found
        API-->>FE: 409 "User already exists"
    else Email available
        DB-->>API: null
        API->>API: bcrypt.hash(password, 10)
        API->>DB: create({ name, email, hashedPw, role: STUDENT })
        DB-->>API: Created user
        API-->>FE: 201 { id, name, email, role }
        FE->>U: Redirect → /signin?registered=true
    end
```

---

## 6. Database Schema Analysis

### 6.1 Entity Relationship Diagram

```mermaid
erDiagram
    User {
        string id PK "cuid()"
        string name "nullable"
        string email UK "nullable, unique"
        datetime emailVerified "nullable"
        string password "nullable (OAuth users)"
        string image "nullable"
        UserRole role "default: STUDENT"
        string experience "nullable"
        string bio "nullable"
        datetime createdAt
        datetime updatedAt
    }

    Account {
        string id PK "cuid()"
        string userId FK
        string type
        string provider
        string providerAccountId
        string refresh_token "nullable"
        string access_token "nullable"
        int expires_at "nullable"
        string token_type "nullable"
        string scope "nullable"
        string id_token "nullable"
        string session_state "nullable"
    }

    Session {
        string id PK "cuid()"
        string sessionToken UK
        string userId FK
        datetime expires
    }

    VerificationToken {
        string identifier
        string token UK
        datetime expires
    }

    Course {
        string id PK "cuid()"
        string title
        string description "nullable"
        string imageUrl "nullable"
        boolean published "default: false"
        datetime createdAt
        datetime updatedAt
    }

    UserCourse {
        string userId PK_FK
        string courseId PK_FK
        UserCourseRole role "default: STUDENT"
        datetime enrolledAt
    }

    User ||--o{ Account : "has"
    User ||--o{ Session : "has"
    User ||--o{ UserCourse : "enrolls in"
    Course ||--o{ UserCourse : "has enrollees"
```

### 6.2 Schema vs Mock Data Gap

The database schema and the mock data structures diverge significantly:

```mermaid
graph LR
    subgraph DB_Course["Prisma Course Model"]
        D1["id"]
        D2["title"]
        D3["description"]
        D4["imageUrl"]
        D5["published"]
        D6["createdAt / updatedAt"]
    end

    subgraph Mock_Course["Mock Course Interface"]
        M1["id, title, description, imageUrl"]
        M2["category ❌"]
        M3["level ❌"]
        M4["duration ❌"]
        M5["rating, reviews ❌"]
        M6["mentor (embedded object) ❌"]
        M7["featured ❌"]
        M8["enrollmentCount ❌"]
        M9["popularity ❌"]
    end

    DB_Course -.->|"Missing fields"| Mock_Course

    style M2 fill:#ffcdd2,stroke:#c62828
    style M3 fill:#ffcdd2,stroke:#c62828
    style M4 fill:#ffcdd2,stroke:#c62828
    style M5 fill:#ffcdd2,stroke:#c62828
    style M6 fill:#ffcdd2,stroke:#c62828
    style M7 fill:#ffcdd2,stroke:#c62828
    style M8 fill:#ffcdd2,stroke:#c62828
    style M9 fill:#ffcdd2,stroke:#c62828
```

**At least 8 fields** present in the mock `Course` interface have no corresponding columns in the Prisma schema. To ship real data integration, the Prisma schema must be extended.

### 6.3 Enums

```mermaid
graph LR
    subgraph UserRole
        STUDENT["STUDENT"]
        MENTOR["MENTOR"]
        ADMIN["ADMIN"]
    end

    subgraph UserCourseRole
        UC_STUDENT["STUDENT"]
        UC_MENTOR["MENTOR"]
    end
```

---

## 7. Routing & Page Architecture

### 7.1 Route Map

```mermaid
graph TD
    subgraph Public["Public Routes"]
        HOME["/ (Landing)"]
        SIGNIN["/signin"]
        SIGNUP["/signup"]
        COURSES["/courses"]
        UNAUTH["/unauthorized"]
    end

    subgraph Protected["Protected Routes (Auth Required)"]
        DASH["/dashboard"]
        PROFILE["/profile"]
    end

    subgraph RoleProtected["Role-Protected Routes"]
        ADMIN_R["/admin/* (ADMIN only)"]
        MENTOR_R["/mentor/* (MENTOR/ADMIN)"]
        MANAGE["/courses/manage/* (Auth)"]
    end

    subgraph API["API Routes"]
        NEXTAUTH_API["/api/auth/*"]
        REGISTER_API["/api/auth/register"]
    end

    subgraph Ghost["⚠️ Referenced but Non-Existent"]
        PROGRESS["/progress"]
        CALENDAR["/calendar"]
        ADMIN_USERS["/admin/users"]
        ADMIN_COURSES["/admin/courses"]
        ADMIN_MENTORS["/admin/mentors"]
        MENTOR_COURSES["/mentor/courses"]
        MENTOR_QUESTIONS["/mentor/questions"]
        SESSION_PREP["/session/prep/:id"]
        COURSE_DETAIL["/courses/:id"]
        COURSE_MANAGE["/courses/:id/manage"]
        ADMIN_CREATE["/admin/courses/create"]
        ABOUT["/about"]
        CONTACT["/contact"]
    end

    DASH -.->|links to| PROGRESS
    DASH -.->|links to| CALENDAR
    DASH -.->|links to| ADMIN_USERS
    DASH -.->|links to| ADMIN_COURSES
    DASH -.->|links to| ADMIN_MENTORS
    DASH -.->|links to| MENTOR_COURSES
    DASH -.->|links to| MENTOR_QUESTIONS
    DASH -.->|links to| SESSION_PREP

    style Ghost fill:#fff3e0,stroke:#e65100
    style PROGRESS fill:#ffcdd2,stroke:#c62828
    style CALENDAR fill:#ffcdd2,stroke:#c62828
    style ADMIN_USERS fill:#ffcdd2,stroke:#c62828
    style ADMIN_COURSES fill:#ffcdd2,stroke:#c62828
    style ADMIN_MENTORS fill:#ffcdd2,stroke:#c62828
    style MENTOR_COURSES fill:#ffcdd2,stroke:#c62828
    style MENTOR_QUESTIONS fill:#ffcdd2,stroke:#c62828
    style SESSION_PREP fill:#ffcdd2,stroke:#c62828
    style COURSE_DETAIL fill:#ffcdd2,stroke:#c62828
    style COURSE_MANAGE fill:#ffcdd2,stroke:#c62828
    style ADMIN_CREATE fill:#ffcdd2,stroke:#c62828
    style ABOUT fill:#ffcdd2,stroke:#c62828
    style CONTACT fill:#ffcdd2,stroke:#c62828
```

### 7.2 Broken Links Inventory

| Source Page | Link Target | Status |
|-------------|-------------|--------|
| Dashboard (Student) | `/progress` | ❌ 404 |
| Dashboard (Student) | `/calendar` | ❌ 404 |
| Dashboard (Mentor) | `/mentor/courses` | ❌ 404 |
| Dashboard (Mentor) | `/mentor/questions` | ❌ 404 |
| Dashboard (Mentor) | `/session/prep/:id` | ❌ 404 |
| Dashboard (Admin) | `/admin/users` | ❌ 404 |
| Dashboard (Admin) | `/admin/courses` | ❌ 404 |
| Dashboard (Admin) | `/admin/mentors` | ❌ 404 |
| Courses (Admin) | `/admin/courses/create` | ❌ 404 |
| Courses page | `/courses/:id` | ❌ 404 |
| Courses (Mentor) | `/courses/:id/manage` | ❌ 404 |
| Footer | `/about` | ❌ 404 |
| Footer | `/contact` | ❌ 404 |
| Home | `/courses/intro-machine-learning` | ❌ 404 |
| Home | `/courses/deep-learning-pytorch` | ❌ 404 |
| Home | `/courses/large-language-models` | ❌ 404 |
| Header (Admin) | `/admin` | ❌ 404 |

**Total: 17+ broken internal links**

---

## 8. Component Architecture

### 8.1 Component Tree

```mermaid
graph TD
    HTML["html"]
    BODY["body"]

    HTML --> BODY
    BODY --> THEME_PROVIDER["ThemeProvider<br/>(next-themes)"]
    THEME_PROVIDER --> SESSION_PROVIDER["SessionProvider<br/>(NextAuth)"]
    SESSION_PROVIDER --> FLEX_LAYOUT["div.flex.flex-col"]

    FLEX_LAYOUT --> HEADER["Header"]
    FLEX_LAYOUT --> MAIN["main (Page Content)"]
    FLEX_LAYOUT --> FOOTER["Footer"]

    HEADER --> NAV_DESKTOP["Desktop Nav"]
    HEADER --> NAV_MOBILE["Mobile Nav"]
    HEADER --> THEME_TOGGLE["ThemeToggle"]

    subgraph Pages["Page-Level Components"]
        LANDING["HomePage"]
        SIGNIN_P["SignInPage"]
        SIGNUP_P["SignUpPage"]
        COURSES_P["CoursesPage"]
        DASH_P["DashboardPage"]
        PROFILE_P["ProfilePage"]
        UNAUTH_P["UnauthorizedPage"]
    end

    COURSES_P --> COURSE_FILTERS["CourseFilters"]
    COURSES_P --> COURSE_VIEW_OPTS["CourseViewOptions"]
    COURSES_P --> COURSE_CARDS["CourseCard (×N)"]

    DASH_P --> STUDENT_DASH["StudentDashboard"]
    DASH_P --> MENTOR_DASH["MentorDashboard"]
    DASH_P --> ADMIN_DASH["AdminDashboard"]
    STUDENT_DASH --> DASH_COURSE_CARD["CourseCard (inline)"]
```

### 8.2 Component Classification

| Component | Type | Server/Client | Reusable | Props Interface |
|-----------|------|---------------|----------|-----------------|
| `Header` | Layout | Client | Yes | None (uses `useSession`) |
| `Footer` | Layout | Server | Yes | None |
| `SessionProvider` | Provider | Client | Yes | `{ children }` |
| `ThemeProvider` | Provider | Client | Yes | `ThemeProviderProps` |
| `ThemeToggle` | UI | Client | Yes | None |
| `Button` | UI | Server/Client | Yes | `ButtonProps` (CVA variants) |
| `CourseCard` | Feature | Server | Yes | `CourseCardProps` |
| `CourseFilters` | Feature | Client | Yes | `CourseFiltersProps` |
| `CourseViewOptions` | Feature | Client | Yes | `CourseViewOptionsProps` |

### 8.3 Button Component Variant System

```mermaid
graph TD
    BUTTON["Button Component"]

    BUTTON --> V_DEFAULT["default<br/>bg-blue-600"]
    BUTTON --> V_DESTRUCTIVE["destructive<br/>bg-red-600"]
    BUTTON --> V_OUTLINE["outline<br/>border, transparent"]
    BUTTON --> V_SUBTLE["subtle<br/>bg-blue-100"]
    BUTTON --> V_GHOST["ghost<br/>transparent"]
    BUTTON --> V_LINK["link<br/>underline"]

    BUTTON --> S_DEFAULT["default<br/>h-10 py-2 px-4"]
    BUTTON --> S_SM["sm<br/>h-9 px-3"]
    BUTTON --> S_LG["lg<br/>h-11 px-8"]
    BUTTON --> S_ICON["icon<br/>h-10 w-10"]

    BUTTON --> FEAT_HREF["href → renders as Link"]
    BUTTON --> FEAT_LOADING["loading → spinner + disabled"]
    BUTTON --> FEAT_FULLWIDTH["fullWidth → w-full"]
```

---

## 9. Data Flow & State Management

### 9.1 Data Sources

```mermaid
graph TD
    subgraph Real["Real Data (Prisma → SQLite)"]
        USER_DATA["User accounts"]
        AUTH_DATA["Auth sessions / accounts"]
        COURSE_DB["Course entities<br/>(empty schema)"]
        ENROLLMENT_DB["UserCourse enrollments<br/>(empty schema)"]
    end

    subgraph Mock["Mock Data (Static Arrays)"]
        ALL_COURSES["allCourses (12 items)"]
        ENROLLED["enrolledCourses (3 items)"]
        TEACHING["teachingCourses (3 items)"]
        MENTORS_MOCK["mentors (5 items)"]
        CATEGORIES["categories (7 items)"]
        LEVELS["difficultyLevels (3 items)"]
        DURATION_OPTS["durationOptions (3 items)"]
    end

    subgraph Consumers["Consuming Pages"]
        C_COURSES["courses/page.tsx"]
        C_DASHBOARD["dashboard/page.tsx"]
    end

    ALL_COURSES --> C_COURSES
    ENROLLED --> C_COURSES
    TEACHING --> C_COURSES
    USER_DATA --> C_DASHBOARD

    style Mock fill:#fff3e0,stroke:#e65100
    style Real fill:#e8f5e9,stroke:#2e7d32
```

### 9.2 State Management Approach

The application uses **no global state library**. State is managed through:

1. **Server-side sessions** — `auth()` / `getSession()` for server components
2. **Client-side session hook** — `useSession()` via NextAuth React provider
3. **Local component state** — `useState()` for forms, filters, view modes
4. **URL state** — Query params (minimal usage)

```mermaid
graph LR
    subgraph Server["Server-Side State"]
        AUTH_FN["auth()<br/>getSession()<br/>getCurrentUser()"]
        PRISMA_Q["Prisma Queries"]
    end

    subgraph Client["Client-Side State"]
        USE_SESSION["useSession()"]
        USE_STATE["useState()<br/>— forms<br/>— filters<br/>— UI toggles"]
    end

    AUTH_FN --> PRISMA_Q
    USE_SESSION -.->|"Hydrated from"| AUTH_FN
```

---

## 10. User Flows & Product Features

### 10.1 Core User Flows

```mermaid
journey
    title Student User Journey
    section Discovery
        Visit landing page: 5: Student
        Browse featured courses: 4: Student
        Click "Explore Courses": 5: Student
    section Registration
        Click "Sign Up": 5: Student
        Fill registration form: 4: Student
        Submit & redirect to sign-in: 3: Student
        Sign in with credentials: 4: Student
    section Learning
        View dashboard: 4: Student
        Browse course catalog: 5: Student
        Filter by category/level: 4: Student
        View course detail: 1: Student
        Enroll in course: 1: Student
        Track progress: 2: Student
    section Profile
        View profile: 4: Student
        Edit profile (simulated): 2: Student
```

> Scores of 1-2 indicate features that are **not yet functional** despite UI presence.

### 10.2 Feature Implementation Status

```mermaid
graph TD
    subgraph Implemented["✅ Fully Implemented"]
        F1["User Registration"]
        F2["Email/Password Sign-In"]
        F3["OAuth Sign-In (Google, GitHub)"]
        F4["JWT Session Management"]
        F5["Role-Based Middleware"]
        F6["Dark/Light Theme Toggle"]
        F7["Responsive Layout"]
        F8["Landing Page"]
        F9["Unauthorized Access Page"]
    end

    subgraph MockImpl["⚠️ Implemented with Mock Data"]
        F10["Course Catalog Browsing"]
        F11["Course Filtering & Search"]
        F12["Course Sorting"]
        F13["Grid/List View Toggle"]
        F14["Student Dashboard View"]
        F15["Mentor Dashboard View"]
        F16["Admin Dashboard View"]
        F17["Enrolled Courses Display"]
    end

    subgraph UIOnly["🔲 UI Shell Only"]
        F18["Profile Editing"]
        F19["Bookmark/Wishlist"]
        F20["Admin Course Metrics"]
        F21["Course Progress Tracking"]
    end

    subgraph NotStarted["❌ Not Started"]
        F22["Course Detail Pages"]
        F23["Enrollment API"]
        F24["Course CRUD API"]
        F25["Admin User Management"]
        F26["Mentor Course Management"]
        F27["Search Typeahead"]
        F28["Analytics Dashboard"]
        F29["Notifications"]
        F30["Profile Update API"]
    end

    style Implemented fill:#c8e6c9,stroke:#2e7d32
    style MockImpl fill:#fff3e0,stroke:#e65100
    style UIOnly fill:#e3f2fd,stroke:#1565c0
    style NotStarted fill:#ffcdd2,stroke:#c62828
```

### 10.3 Course Catalog Filtering Flow

```mermaid
stateDiagram-v2
    [*] --> InitialLoad: Page loads
    InitialLoad --> AllCourses: Fetch allCourses (mock)

    AllCourses --> Filtered: Apply filters
    Filtered --> Sorted: Apply sort

    state Filtered {
        [*] --> SearchFilter: Text search
        SearchFilter --> CategoryFilter: Category checkboxes
        CategoryFilter --> LevelFilter: Difficulty checkboxes
        LevelFilter --> DurationFilter: Duration checkboxes
        DurationFilter --> EnrollmentFilter: "My enrolled" toggle
    }

    state Sorted {
        [*] --> ByPopularity: Default
        ByPopularity --> ByNewest
        ByNewest --> ByRating
        ByRating --> ByTitle
    }

    Sorted --> RenderCards: Display results
    RenderCards --> EmptyState: 0 results
    EmptyState --> Filtered: Clear filters
```

---

## 11. Role-Based Experience Mapping

### 11.1 Navigation Visibility

```mermaid
graph TD
    subgraph AllUsers["All Users"]
        HOME_LINK["Home"]
        COURSES_LINK["Courses"]
    end

    subgraph Authenticated["Authenticated Users"]
        DASH_LINK["Dashboard"]
        PROFILE_LINK["Profile"]
        SIGNOUT["Sign Out"]
    end

    subgraph AdminOnly["Admin Only"]
        ADMIN_LINK["Admin"]
    end

    subgraph Unauthenticated["Unauthenticated"]
        SIGNIN_LINK["Sign In"]
        SIGNUP_LINK["Sign Up"]
    end
```

### 11.2 Dashboard Content by Role

```mermaid
graph TD
    DASHBOARD["Dashboard Page"]

    DASHBOARD --> WELCOME["Welcome Message<br/>(all roles)"]
    DASHBOARD --> BROWSE_LINK["Browse Courses Link<br/>(all roles)"]

    DASHBOARD --> STUDENT_VIEW["Student View"]
    STUDENT_VIEW --> PROGRESS["Your Progress<br/>(hardcoded 45%)"]
    STUDENT_VIEW --> SESSIONS["Upcoming Sessions<br/>(hardcoded)"]
    STUDENT_VIEW --> ENROLLED_CARDS["3 Enrolled Course Cards<br/>(hardcoded)"]

    DASHBOARD --> MENTOR_VIEW["Mentor View"]
    MENTOR_VIEW --> MY_COURSES_M["Your Courses<br/>(hardcoded '3 courses, 45 students')"]
    MENTOR_VIEW --> QUESTIONS["Student Questions<br/>(hardcoded '5 unanswered')"]
    MENTOR_VIEW --> UPCOMING["Upcoming Sessions<br/>(hardcoded)"]

    DASHBOARD --> ADMIN_VIEW["Admin View"]
    ADMIN_VIEW --> USERS_STAT["Users: 245"]
    ADMIN_VIEW --> COURSES_STAT["Courses: 12"]
    ADMIN_VIEW --> MENTORS_STAT["Mentors: 18"]
    ADMIN_VIEW --> CHART["Analytics Chart<br/>(placeholder)"]

    style PROGRESS fill:#fff3e0,stroke:#e65100
    style SESSIONS fill:#fff3e0,stroke:#e65100
    style ENROLLED_CARDS fill:#fff3e0,stroke:#e65100
    style MY_COURSES_M fill:#fff3e0,stroke:#e65100
    style QUESTIONS fill:#fff3e0,stroke:#e65100
    style UPCOMING fill:#fff3e0,stroke:#e65100
    style USERS_STAT fill:#fff3e0,stroke:#e65100
    style COURSES_STAT fill:#fff3e0,stroke:#e65100
    style MENTORS_STAT fill:#fff3e0,stroke:#e65100
    style CHART fill:#ffcdd2,stroke:#c62828
```

### 11.3 Courses Page by Role

| Feature | Student | Mentor | Admin |
|---------|---------|--------|-------|
| Continue Learning section | ✅ | — | — |
| My Enrolled filter | ✅ | — | — |
| Teaching Courses section | — | ✅ | — |
| Student metrics per course | — | ✅ | — |
| Course Management dashboard | — | — | ✅ |
| Tabular admin view | — | — | ✅ |
| "New Course" button | — | — | ✅ |
| Search & Filters | ✅ | ✅ | ✅ |
| Grid/List toggle | ✅ | ✅ | ✅ |
| Sort options | ✅ | ✅ | ✅ |

---

## 12. API Surface

### 12.1 Existing Endpoints

```mermaid
graph LR
    subgraph Endpoints["API Routes"]
        AUTH_CATCH["GET/POST /api/auth/*<br/>(NextAuth handlers)"]
        REGISTER["POST /api/auth/register"]
    end

    AUTH_CATCH --> SIGNIN_API["Sign-in flow"]
    AUTH_CATCH --> SIGNOUT_API["Sign-out flow"]
    AUTH_CATCH --> SESSION_API["Session check"]
    AUTH_CATCH --> CALLBACK_API["OAuth callbacks"]
    AUTH_CATCH --> CSRF_API["CSRF token"]

    REGISTER --> VALIDATE["Validate fields"]
    VALIDATE --> CHECK_DUP["Check duplicate email"]
    CHECK_DUP --> HASH["bcrypt.hash()"]
    HASH --> CREATE_USER["prisma.user.create()"]
```

### 12.2 Missing API Endpoints (Required)

| Endpoint | Method | Purpose | Priority |
|----------|--------|---------|----------|
| `/api/courses` | GET | List courses from DB | 🔴 Critical |
| `/api/courses` | POST | Create course (Admin) | 🔴 Critical |
| `/api/courses/[id]` | GET | Single course detail | 🔴 Critical |
| `/api/courses/[id]` | PUT/PATCH | Update course | 🟡 High |
| `/api/courses/[id]` | DELETE | Delete course | 🟡 High |
| `/api/courses/[id]/enroll` | POST | Enroll in course | 🔴 Critical |
| `/api/users/profile` | PUT/PATCH | Update profile | 🟡 High |
| `/api/users` | GET | List users (Admin) | 🟢 Medium |
| `/api/users/[id]` | GET/PUT/DELETE | Manage user (Admin) | 🟢 Medium |
| `/api/analytics/*` | GET | Dashboard analytics | 🟢 Medium |

### 12.3 Registration Endpoint Analysis

**`POST /api/auth/register`** — present validation issues:

```mermaid
graph TD
    INPUT["Request Body:<br/>{ name, email, password }"]

    INPUT --> V1{"name, email, password<br/>all present?"}
    V1 -->|No| E400["400: Missing required fields"]
    V1 -->|Yes| V2{"Email format<br/>validated?"}
    V2 -->|"❌ NO"| ISSUE1["⚠️ No email format validation"]
    V2 --> V3{"Password strength<br/>validated?"}
    V3 -->|"❌ NO"| ISSUE2["⚠️ No server-side password rules"]
    V3 --> V4{"Name sanitized?"}
    V4 -->|"❌ NO"| ISSUE3["⚠️ No input sanitization"]

    style ISSUE1 fill:#ffcdd2,stroke:#c62828
    style ISSUE2 fill:#ffcdd2,stroke:#c62828
    style ISSUE3 fill:#ffcdd2,stroke:#c62828
```

---

## 13. Design Patterns & Code Quality

### 13.1 Patterns Identified

| Pattern | Where | Assessment |
|---------|-------|------------|
| **Server Components by default** | `dashboard/page.tsx`, landing page | ✅ Good — follows Next.js best practices |
| **Client boundary at interactivity** | `"use client"` on forms, filters | ✅ Good — appropriate use |
| **Provider composition** | `ThemeProvider` → `SessionProvider` in layout | ✅ Good |
| **CVA for variants** | `Button.tsx` with `cva()` | ✅ Good — scalable pattern |
| **Singleton Prisma** | `global.prisma` in dev | ✅ Good — prevents connection exhaustion |
| **JWT with role propagation** | `jwt()` / `session()` callbacks | ✅ Good — efficient RBAC |
| **Middleware guard** | Multi-pattern matcher | ✅ Good — defense in depth |
| **Helper functions for auth** | `checkRole()`, `requireAuth()`, `isAuthenticated()` | ✅ Good patterns, partially used |

### 13.2 Anti-Patterns Identified

| Anti-Pattern | Location | Impact |
|-------------|----------|--------|
| **Mock data in production code** | `coursesData.ts` imported by pages | 🔴 Core functionality blocked |
| **Duplicate auth config** | `auth-config.ts` + `auth-options.ts` | 🟡 Confusion risk |
| **Hardcoded mock user** | `courses/page.tsx` — `useUserMock()` | 🔴 Bypasses real auth |
| **Inline component definitions** | `dashboard/page.tsx` — `CourseCard` redefined locally | 🟡 Duplication with `components/courses/CourseCard` |
| **Error details in API responses** | `register/route.ts` returns `error.message` | 🟡 Security concern |
| **Links to non-existent routes** | 17+ broken links | 🔴 User experience failure |
| **Simulated operations** | Profile update is `setTimeout` | 🟡 False user feedback |

### 13.3 Code Metrics

```mermaid
graph TD
    subgraph Counts["Codebase Counts"]
        PAGES["Pages: 7"]
        COMPONENTS["Components: 9"]
        API_ROUTES["API Routes: 2"]
        LIB_FILES["Library Files: 5"]
        TYPES["Type Definition Files: 1"]
        TESTS["Test Files: 0 ❌"]
    end
```

| Metric | Value |
|--------|-------|
| Total source files | ~24 |
| Lines of code (estimated) | ~3,500 |
| Test coverage | **0%** |
| TypeScript strict mode | ✅ Enabled |
| ESLint configured | ✅ `next/core-web-vitals` + `next/typescript` |
| Components with dark mode | ~90% |

---

## 14. Technical Debt & Risk Register

### 14.1 Debt Heatmap

```mermaid
quadrantChart
    title Technical Debt: Impact vs Effort
    x-axis Low Effort --> High Effort
    y-axis Low Impact --> High Impact

    quadrant-1 Do First
    quadrant-2 Plan Carefully
    quadrant-3 Nice to Have
    quadrant-4 Quick Wins

    "Mock data removal": [0.7, 0.95]
    "Broken links": [0.3, 0.8]
    "Missing API routes": [0.8, 0.9]
    "Schema migration": [0.6, 0.85]
    "Profile update API": [0.4, 0.5]
    "Auth config dedup": [0.1, 0.3]
    "Server validation": [0.3, 0.7]
    "Test suite": [0.7, 0.6]
    "Error response cleanup": [0.15, 0.4]
    "Course detail pages": [0.6, 0.75]
    "Analytics placeholder": [0.8, 0.4]
```

### 14.2 Prioritized Debt Items

| # | Debt Item | Severity | Description |
|---|-----------|----------|-------------|
| 1 | **Mock data dependency** | 🔴 Critical | `courses/page.tsx` uses `useUserMock()` instead of real auth; all course data is static |
| 2 | **17+ broken links** | 🔴 Critical | Dashboard, courses page, home page, and footer link to routes that don't exist |
| 3 | **No server-side validation on registration** | 🔴 High | No email format or password strength validation on `POST /api/auth/register` |
| 4 | **Schema-mock impedance mismatch** | 🔴 High | Prisma `Course` model missing ~8 fields that the UI expects |
| 5 | **Zero test coverage** | 🟡 High | No integration or unit tests for auth, APIs, or middleware |
| 6 | **Duplicate auth configuration** | 🟡 Medium | `auth-options.ts` duplicates `auth-config.ts` — dead code |
| 7 | **Error message exposure** | 🟡 Medium | Registration API returns `error.message` to client |
| 8 | **Profile update is simulated** | 🟡 Medium | `handleSubmit` uses `setTimeout` instead of API call |
| 9 | **Dashboard `CourseCard` duplication** | 🟢 Low | Inline `CourseCard` in `dashboard/page.tsx` duplicates `components/courses/CourseCard` |
| 10 | **NextAuth beta dependency** | 🟢 Low | v5 is still in beta; API may change |
| 11 | **No loading states on courses page** | 🟢 Low | Initial render could flash empty |
| 12 | **`getAvatarUrl` uses external service** | 🟢 Low | `ui-avatars.com` is a third-party dependency |

---

## 15. Security Audit

### 15.1 Security Overview

```mermaid
graph TD
    subgraph Good["✅ Security Positives"]
        G1["bcrypt password hashing (cost 10)"]
        G2["JWT-based session strategy"]
        G3["Middleware route protection"]
        G4["CSRF via NextAuth"]
        G5["Password not returned in registration response"]
        G6["OAuth provider support"]
        G7["Server-side auth checks in dashboard"]
    end

    subgraph Issues["⚠️ Security Issues"]
        I1["No email format validation on registration"]
        I2["No password policy on server"]
        I3["Error.message exposed to client"]
        I4["No rate limiting on registration/signin"]
        I5["OAuth secrets fallback to empty string"]
        I6["No input sanitization on registration"]
        I7["Profile image URL stored as user input<br/>(potential SSRF)"]
    end

    style Good fill:#c8e6c9,stroke:#2e7d32
    style Issues fill:#ffcdd2,stroke:#c62828
```

### 15.2 OWASP Top 10 Assessment

| OWASP Category | Status | Notes |
|---------------|--------|-------|
| **A01: Broken Access Control** | ⚠️ Partial | Middleware is solid but `courses/page.tsx` bypasses real auth with mock |
| **A02: Cryptographic Failures** | ✅ Good | bcrypt with cost 10, JWT secrets from env |
| **A03: Injection** | ⚠️ Risk | No input validation/sanitization on registration fields |
| **A04: Insecure Design** | ⚠️ Risk | Mock user in production code path |
| **A05: Security Misconfiguration** | ⚠️ Minor | OAuth secrets default to `""` instead of throwing |
| **A06: Vulnerable Components** | ⚠️ Minor | NextAuth v5 beta |
| **A07: Auth Failures** | ⚠️ Risk | No rate limiting, no password policy on server |
| **A08: Data Integrity** | ✅ OK | JWT signed tokens |
| **A09: Logging Failures** | ⚠️ Gap | `console.error` only, no structured logging |
| **A10: SSRF** | ⚠️ Risk | `getAvatarUrl()` and profile image URL could be exploited |

---

## 16. Product Roadmap & Gap Analysis

### 16.1 Feature Gap vs PRD

Based on the **PRD 000-course-dashboard.md**:

```mermaid
graph TD
    subgraph Completed["PRD Requirements - Completed"]
        P1["Grid/List view layouts ✅"]
        P2["Course card design ✅"]
        P3["Search & filtering ✅"]
        P4["Sort options ✅"]
        P5["Role-specific views ✅"]
        P6["Responsive design ✅"]
        P7["Filter count indicators ✅"]
        P8["Empty state handling ✅"]
    end

    subgraph Partial["PRD Requirements - Partially Done"]
        P9["Bookmark UI (no backend) ⚠️"]
        P10["Admin metrics (mock data) ⚠️"]
        P11["Enrollment indicators (mock) ⚠️"]
    end

    subgraph Missing["PRD Requirements - Not Started"]
        P12["Database integration ❌"]
        P13["Real auth in courses page ❌"]
        P14["Typeahead search ❌"]
        P15["Filter persistence ❌"]
        P16["Lazy loading ❌"]
        P17["Pagination ❌"]
        P18["Course recommendations ❌"]
        P19["Bulk admin actions ❌"]
        P20["Analytics tracking ❌"]
        P21["WCAG 2.1 AA audit ❌"]
    end

    style Completed fill:#c8e6c9,stroke:#2e7d32
    style Partial fill:#fff3e0,stroke:#e65100
    style Missing fill:#ffcdd2,stroke:#c62828
```

### 16.2 Suggested Implementation Phases

```mermaid
gantt
    title Suggested Implementation Roadmap
    dateFormat YYYY-MM-DD
    axisFormat %b

    section Phase 1: Foundation
    Extend Prisma schema              :p1a, 2026-03-15, 3d
    Build Course CRUD API              :p1b, after p1a, 5d
    Build Enrollment API               :p1c, after p1a, 3d
    Remove mock data from courses page :p1d, after p1b, 3d
    Fix broken links (remove or create):p1e, 2026-03-15, 2d
    Server-side validation             :p1f, 2026-03-15, 2d

    section Phase 2: Core Features
    Course detail pages                :p2a, after p1d, 5d
    Profile update API                 :p2b, after p1d, 3d
    Real enrollment in courses page    :p2c, after p1c, 4d
    Admin user management pages        :p2d, after p2a, 5d
    Mentor course management           :p2e, after p2a, 5d

    section Phase 3: Polish
    Test suite (auth, API, middleware)  :p3a, after p2a, 7d
    Pagination & lazy loading          :p3b, after p2c, 3d
    Accessibility audit                :p3c, after p3b, 3d
    Analytics tracking                 :p3d, after p3b, 5d
    Search typeahead                   :p3e, after p3b, 3d

    section Phase 4: Advanced
    Course recommendations             :p4a, after p3d, 7d
    Bookmark/wishlist backend          :p4b, after p3a, 3d
    Notification system                :p4c, after p4a, 5d
```

### 16.3 Business Logic Gaps

| Business Concept | DB Support | API | UI | Status |
|-----------------|-----------|-----|-----|--------|
| User registration | ✅ | ✅ | ✅ | **Working** |
| User authentication | ✅ | ✅ | ✅ | **Working** |
| Role assignment | ✅ Schema | ❌ No API | ❌ No UI | **DB only** |
| Course creation | ✅ Schema | ❌ | ❌ | **DB only** |
| Course browsing | ✅ Schema | ❌ | ⚠️ Mock | **UI with mock** |
| Course enrollment | ✅ Schema | ❌ | ⚠️ Mock | **UI with mock** |
| Progress tracking | ❌ No schema | ❌ | ⚠️ Mock | **Not designed** |
| Mentor assignment | ❌ Partial | ❌ | ⚠️ Mock | **Partial schema** |
| Bookmarks / Wishlist | ❌ No schema | ❌ | ⚠️ UI only | **Not designed** |
| Analytics | ❌ No schema | ❌ | ⚠️ Placeholder | **Not designed** |

---

## 17. Recommendations

### 17.1 Immediate Actions (P0)

1. **Remove `useUserMock()`** from `courses/page.tsx` and integrate real `useSession()` from NextAuth
2. **Add server-side validation** to `POST /api/auth/register`: email regex, password minimum length/complexity, name trimming
3. **Remove or hide broken links** — either create placeholder pages or remove the links until routes exist
4. **Delete `auth-options.ts`** — it's unused dead code duplicating `auth-config.ts`
5. **Stop exposing `error.message`** in the registration API catch block

### 17.2 Short-Term (P1)

1. **Extend the Prisma schema** to match the mock data interface: add `category`, `level`, `duration`, `rating`, `featured`, `mentorId` to `Course`
2. **Build a Course API** (`/api/courses` GET, POST; `/api/courses/[id]` GET, PUT, DELETE) with proper authorization
3. **Build an Enrollment API** (`/api/courses/[id]/enroll` POST, DELETE)
4. **Implement Profile Update API** (`/api/users/profile` PATCH) to replace the simulated `setTimeout`
5. **Unify the `CourseCard` component** — remove the inline version from `dashboard/page.tsx`

### 17.3 Medium-Term (P2)

1. **Add a test suite**: Vitest + React Testing Library for components; integration tests for API routes and middleware
2. **Create course detail page** at `/courses/[id]/page.tsx`
3. **Create admin management pages** (users, courses, mentors)
4. **Create mentor management pages** (courses, questions)
5. **Add structured logging** (replace `console.error`)

### 17.4 Architecture Improvements

```mermaid
graph TD
    subgraph Current["Current: Fat Pages"]
        PAGE["Page Component"]
        PAGE --> PRISMA_DIRECT["Direct Prisma calls"]
        PAGE --> MOCK_DATA["Mock data imports"]
    end

    subgraph Target["Target: Layered Architecture"]
        PAGE2["Thin Page Component"]
        PAGE2 --> SERVICE["Service Layer<br/>(business logic)"]
        SERVICE --> REPO["Repository Layer<br/>(Prisma access)"]
        REPO --> DB2[(Database)]
    end

    Current -.->|"Refactor to"| Target

    style Current fill:#ffcdd2,stroke:#c62828
    style Target fill:#c8e6c9,stroke:#2e7d32
```

The codebase guidelines specify:
- **Pages and route handlers**: thin
- **Service functions**: business logic
- **Repository functions**: Prisma access

Currently, auth logic follows this partially (utils → prisma), but course/enrollment data has no service or repository layer at all.

---

*This analysis reflects the repository state as of March 14, 2026. It should be updated as major milestones are completed.*
