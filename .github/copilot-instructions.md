# Instructions for Copilot

Contrilab is a modern TypeScript monorepo built for resource sharing and discovery, using pnpm, Turborepo, Next.js 15, and BetterAuth.

## Tech Stack & Tools

- **Package Manager**: pnpm (v9.0.0+)
- **Monorepo**: Turborepo for build orchestration
- **Frontend**: Next.js 15 with App Router (`apps/web/`)
- **Database**: Prisma ORM with PostgreSQL (`packages/prisma/`)
- **Authentication**: BetterAuth with GitHub/Google OAuth
- **Validation**: Zod schemas (`packages/schemas/`)
- **UI**: Shadcn UI components (`packages/ui/`) + Tailwind CSS
- **Testing**: Playwright E2E (`packages/e2e/`), Vitest for units
- **Styling**: Tailwind CSS with custom Shadcn components

## Essential Commands

```bash
# Development
pnpm dev                    # Start all services
pnpm build                  # Build all packages
pnpm lint                   # Lint all packages

# Database
pnpm db:generate           # Generate Prisma client
pnpm db:migrate            # Run migrations
pnpm db:studio             # Open Prisma Studio
pnpm db:push               # Push schema changes (dev only)

# Testing
pnpm test:e2e              # Run Playwright tests
pnpm test:e2e:ui           # Run with UI
pnpm test:e2e:headed       # Run headed mode
```

## Architecture & Patterns

### Monorepo Structure

- `apps/web/` - Main Next.js app with App Router
- `packages/prisma/` - Database schema, generated client in `generated/prisma/`
- `packages/schemas/` - Shared Zod validation schemas
- `packages/ui/` - Shadcn components exported from `src/shad/ui/`
- `packages/e2e/` - Playwright tests with global setup/teardown

### Authentication Flow (BetterAuth)

- Server config: `apps/web/app/lib/auth.ts` (betterAuth instance)
- Client: `apps/web/app/lib/auth-client.ts` (React hooks, social helpers)
- API handler: `apps/web/app/api/auth/[...all]/route.ts`
- Session validation in API routes: `await auth.api.getSession({ headers })`

### API Route Pattern

```typescript
// apps/web/app/api/resources/route.ts
import { auth } from "../../lib/auth";
import { createResourceSchema } from "@repo/schemas";

export async function POST(request: NextRequest) {
  const session = await auth.api.getSession({ headers: request.headers });
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const validatedData = createResourceSchema.parse(body);
  // Use Prisma with select (not include) for performance
}
```

### Component Patterns

- Use `@repo/ui` imports for Shadcn components
- Form validation with react-hook-form + Zod resolvers
- Components in `apps/web/app/components/` use UpperCamelCase
- Server components by default, add "use client" only when needed

### Database Patterns

- Prisma schema in `packages/prisma/prisma/schema.prisma`
- Generated client: `import { PrismaClient } from "@repo/prisma"`
- Always use `select` over `include` for performance
- Use `Prisma.ResourceWhereInput` types for complex queries

## Development Guidelines

### Code Style

- TypeScript for all files
- Sentence case for UI text ("Add resource" not "Add Resource")
- Use early returns to reduce nesting
- Prefer composition over prop drilling
- Shadcn components: use `canary` version, not `latest`

### Security & Performance

- Never expose sensitive fields (e.g., `credential.key`)
- Validate all API inputs with Zod schemas from `@repo/schemas`
- Use session-based auth checks in all protected routes
- Optimize database queries with proper `select` clauses

### Testing Strategy

- E2E tests in `packages/e2e/tests/` for user workflows
- Test API endpoints for status, format, and content
- Use descriptive test names explaining behavior
- Keep tests isolated and independent

### Environment & Deployment

Required env vars (see `turbo.json`):

- `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`
- `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`, `GITHUB_TOKEN`
- `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`
- `NEXT_PUBLIC_APP_URL`

### PR Guidelines

- Self-review with explanatory comments for complex changes
- Include videos showing before/after (light/dark, mobile/desktop)
- For large PRs: split by Database → Backend → Frontend → Tests
- Ensure all tests pass and functional changes have E2E coverage
