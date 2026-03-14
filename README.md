# AIAcademy Demo

A Next.js scaffold for an AI learning platform. Authentication, role-based dashboards, and course browsing UI included—extend as needed.

## First-Time Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Generate the Prisma client**
   ```bash
   npx prisma generate
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```

   Then edit `.env` and set your `AUTH_SECRET`:
   ```bash
   # Generate a secret with:
   openssl rand -base64 32
   ```

4. **Initialize the database**
   ```bash
   npx prisma db push
   ```

5. **Start the dev server**
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## What's Included

- **Auth**: Sign up/in with credentials or OAuth (Google, GitHub)
- **Roles**: Student, Mentor, Admin with protected routes
- **UI**: Course listing with filters, responsive layout, dark mode

## What's Scaffolded

- Profile saves (simulated)
- Course detail pages
- Admin/mentor management
- Pagination, analytics

## Tech

Next.js 16 · React 19 · NextAuth.js 5 · Prisma + SQLite · Tailwind CSS 4

## Copilot Repository Instructions

This repository includes persistent Copilot guidance at [`.github/copilot-instructions.md`](.github/copilot-instructions.md).

Purpose:
- Keep generated code aligned with project architecture and quality standards
- Avoid reintroducing known issues already documented in [`REPOSITORY_FULL_ANALYSIS.md`](REPOSITORY_FULL_ANALYSIS.md)

What it enforces:
- Thin pages and route handlers; business logic in services
- Prisma access through repository-style functions
- No new production behavior based on static mock arrays
- Consistent auth and RBAC behavior
- Server-side validation for mutation endpoints
- No links to non-existent routes
- Required auth and validation test coverage for relevant changes

How to verify it is active:
1. Reload VS Code window.
2. Start a fresh Copilot chat in this workspace.
3. Ask for a generated API route example.
4. Confirm output includes the canary line:
   // aiacademy-copilot-canary:v2

If canary is missing:
- Ensure [`.github/copilot-instructions.md`](.github/copilot-instructions.md) exists at repository root.
- Reload VS Code and retry in a new chat session.
