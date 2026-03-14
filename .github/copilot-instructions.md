# AI Academy Copilot Instructions (Repository Baseline)

## Source of truth
- The comprehensive multi-perspective analysis (architect, developer, PM) is in [COMPREHENSIVE_ANALYSIS.md](COMPREHENSIVE_ANALYSIS.md).
- The PRD with up-to-date implementation status and prioritized next steps is in [prds/000-course-dashboard.md](prds/000-course-dashboard.md) (§11, updated March 14, 2026).
- For implementation decisions, prioritize the technical debt and roadmap sections in those documents.
- Do not reintroduce issues already listed in the analysis document.

## Codebase state (as of March 14, 2026)
- Authentication (registration, credentials sign-in, Google/GitHub OAuth) is **fully functional**.
- The Courses page and all dashboard stats operate on **static mock data** (`src/lib/data/coursesData.ts`). Do not add new production paths that consume this file.
- `src/app/courses/page.tsx` still uses a `useUserMock()` hook instead of `useSession()`. This must be replaced before any real-data integration.
- Pagination controls on the courses page are **static HTML only** (non-functional). Wire them to real page state when implementing the courses API.
- The active auth configuration is `src/lib/auth/auth-config.ts`. The file `src/lib/auth/auth-options.ts` is dead code and must not be used or extended.
- 17+ internal links point to routes that do not yet exist. Do not add more such links.
- There are **zero automated tests**. Any new feature or API work must include tests.

## Scope
- Prioritize reliability and completion over feature breadth.
- Make the smallest safe change that fully solves the request.

## Architecture rules
- Keep pages and route handlers thin.
- Put business logic in service functions under `src/lib/`.
- Put Prisma access in repository-style functions; never call `prisma` directly from a page or component.
- Do not introduce new production behavior that depends on static mock arrays.
- Use the singleton Prisma client from `src/lib/auth/prisma.ts` — do not create new `PrismaClient` instances.

## Auth and RBAC rules
- The single source of truth for auth is `src/lib/auth/auth-config.ts` (exports `auth`, `signIn`, `signOut`, `GET`, `POST`).
- Do not modify or reference `auth-options.ts`; it should eventually be deleted.
- Preserve JWT and session role propagation: `id`, `role`, `experience`, `bio` must stay in both the JWT and session callbacks.
- Keep middleware matcher patterns consistent with actual route patterns in `src/middleware.ts`.
- For protected features, explicitly handle STUDENT, MENTOR, and ADMIN paths.
- Use `requireAuth()` or `checkRole()` from `src/lib/auth/utils.ts` in server components and route handlers.

## Data and schema rules
- The Prisma `Course` model is missing fields present in the mock interface (category, level, duration, rating, featured, mentorId, etc.). Migrate the schema before wiring up any real course API.
- `UserCourse` is also missing a `progress` field needed for real course-progress tracking.
- When connecting courses to real data, extend `prisma/schema.prisma` and run a migration — do not patch around missing columns.
- The `UserCourse` join table exists for enrollment; use it rather than designing a new enrollment mechanism.

## API and security rules
- Add server-side validation for all POST, PUT, PATCH, and DELETE route handlers.
- Enforce email format and password minimum length (≥ 8 chars) on the server, not only client-side.
- Never expose `error.message` or stack traces in API responses; log them server-side only.
- Never expose sensitive fields (password hash, raw tokens) in API responses.
- Return user-safe error messages and keep technical detail in server logs.
- Apply rate limiting to authentication endpoints before deploying publicly.
- Do not accept raw image URLs from users without validation (SSRF risk).

## Routing and UX integrity
- Do not add links to routes that do not exist.
- If adding a link, create the route in the same change or remove the link.
- Include loading, empty, and error states in all user-facing pages.
- The courses page must use real session data (`useSession`) — never `useUserMock`.

## Component rules
- The canonical `CourseCard` component lives at `src/components/courses/CourseCard.tsx`. Do not redefine it inline in pages.
- Use the `Button` component from `src/components/ui/Button.tsx` (CVA-based variants) for new interactive elements.
- Use `cn()` from `src/lib/utils.ts` for all conditional Tailwind class merging.

## Testing requirements
- For auth or role changes, add tests for unauthenticated and wrong-role access.
- For API mutations, add validation-path tests covering missing fields, invalid formats, and duplicate data.
- Prefer integration tests for route handlers and middleware-sensitive flows.
- The test suite is currently empty — new auth or API work must include at least one test.

## Definition of done
See the **Exit checklist** section below for the full verification list.

## Key commands
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Generate Prisma client after schema changes
npx prisma generate

# Create and apply a migration
npx prisma migrate dev --name <migration-name>

# View database contents
npx prisma studio

# Lint
npm run lint

# Build (type-check + production build)
npm run build
```

## Exit checklist
Before considering a task complete, verify:
- [ ] `npm run build` passes with no TypeScript errors.
- [ ] `npm run lint` passes with no new warnings.
- [ ] No broken internal links introduced (search for `href=` pointing to non-existent routes).
- [ ] Protected route behavior verified for unauthenticated and unauthorized users.
- [ ] Validation present on all new mutation endpoints.
- [ ] No new dependency on `src/lib/data/coursesData.ts` in route handlers or server components.
- [ ] Strict TypeScript compatibility is maintained (`strict: true`).
- [ ] New auth or API work includes at least one test.
- [ ] PRD implementation status (§11 in `prds/000-course-dashboard.md`) updated if a user story or requirement status changed.

## Canary for verification
- For generated API route examples, include this one-line comment exactly once:
  // aiacademy-copilot-canary:v2
