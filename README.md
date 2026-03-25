# Contrilab

A modern web application built with Next.js and powered by Turborepo.

## What's inside?

This Turborepo includes the following packages/apps:

### Apps and Packages

- `web`: The main [Next.js](https://nextjs.org/) application
- `@repo/ui`: Shared React component library using Shadcn/ui
- `@repo/prisma`: Database schema and Prisma client
- `@repo/schemas`: Shared Zod validation schemas
- `@repo/e2e`: End-to-end tests using Playwright
- `@repo/eslint-config`: ESLint configurations
- `@repo/typescript-config`: Shared TypeScript configurations

Each package/app is 100% [TypeScript](https://www.typescriptlang.org/).

### Technology Stack

- **Framework**: [Next.js 15](https://nextjs.org/) with App Router
- **Database**: PostgreSQL with [Prisma](https://www.prisma.io/)
- **Authentication**: [BetterAuth](https://www.better-auth.com/)
- **UI**: [Tailwind CSS](https://tailwindcss.com/) + [Shadcn/ui](https://ui.shadcn.com/)
- **Testing**: [Playwright](https://playwright.dev/) for E2E testing
- **Package Manager**: [pnpm](https://pnpm.io/)
- **Monorepo**: [Turborepo](https://turborepo.com/)

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm 9.0.0+
- PostgreSQL

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd contrilab
```

2. Install dependencies:

```bash
pnpm install
```

3. Set up environment variables:

```bash
cp .env.example .env.local
# Fill in your environment variables
```

4. Set up the database:

```bash
pnpm db:push
```

### Development

To start the development server:

```bash
pnpm dev
```

The application will be available at `http://localhost:3000`.

## Scripts

### Development

```bash
pnpm dev              # Start development server
pnpm build            # Build all packages
pnpm lint             # Lint all packages
pnpm check-types      # Type check all packages
pnpm format           # Format code with Prettier
```

### Database

```bash
pnpm db:generate      # Generate Prisma client
pnpm db:migrate       # Run database migrations
pnpm db:push          # Push schema to database
pnpm db:studio        # Open Prisma Studio
pnpm db:reset         # Reset database
```

### Testing

```bash
pnpm test:e2e         # Run all e2e tests
pnpm test:e2e:headed  # Run e2e tests with visible browser
pnpm test:e2e:debug   # Run e2e tests in debug mode
pnpm test:e2e:ui      # Run e2e tests with UI mode
pnpm test:e2e:report  # Show test report
```

## Testing

This project uses Playwright for end-to-end testing of authentication flows. Tests are located in `packages/e2e/`.

### Running Tests Locally

1. If you don't have Playwright browsers installed globally, install them:

```bash
npx playwright install chromium
```

2. Start the development server:

```bash
pnpm dev
```

3. Run tests (in another terminal):

```bash
pnpm test:e2e
```

For more detailed testing documentation, see [packages/e2e/README.md](./packages/e2e/README.md).

### CI/CD

Tests run automatically in GitHub Actions on:

- Push to `main` or `develop` branches
- Pull requests to `main` or `develop` branches

The CI pipeline includes:

- Linting and type checking
- Building the application
- Running e2e tests with a test database
- Uploading test results and artifacts

### Remote Caching

> [!TIP]
> Vercel Remote Cache is free for all plans. Get started today at [vercel.com](https://vercel.com/signup?/signup?utm_source=remote-cache-sdk&utm_campaign=free_remote_cache).

Turborepo can use a technique known as [Remote Caching](https://turborepo.com/docs/core-concepts/remote-caching) to share cache artifacts across machines, enabling you to share build caches with your team and CI/CD pipelines.

By default, Turborepo will cache locally. To enable Remote Caching you will need an account with Vercel. If you don't have an account you can [create one](https://vercel.com/signup?utm_source=turborepo-examples), then enter the following commands:

```
cd my-turborepo

# With [global `turbo`](https://turborepo.com/docs/getting-started/installation#global-installation) installed (recommended)
turbo login

# Without [global `turbo`](https://turborepo.com/docs/getting-started/installation#global-installation), use your package manager
npx turbo login
yarn exec turbo login
pnpm exec turbo login
```

This will authenticate the Turborepo CLI with your [Vercel account](https://vercel.com/docs/concepts/personal-accounts/overview).

Next, you can link your Turborepo to your Remote Cache by running the following command from the root of your Turborepo:

```
# With [global `turbo`](https://turborepo.com/docs/getting-started/installation#global-installation) installed (recommended)
turbo link

# Without [global `turbo`](https://turborepo.com/docs/getting-started/installation#global-installation), use your package manager
npx turbo link
yarn exec turbo link
pnpm exec turbo link
```

## Useful Links

Learn more about the power of Turborepo:

- [Tasks](https://turborepo.com/docs/crafting-your-repository/running-tasks)
- [Caching](https://turborepo.com/docs/crafting-your-repository/caching)
- [Remote Caching](https://turborepo.com/docs/core-concepts/remote-caching)
- [Filtering](https://turborepo.com/docs/crafting-your-repository/running-tasks#using-filters)
- [Configuration Options](https://turborepo.com/docs/reference/configuration)
- [CLI Usage](https://turborepo.com/docs/reference/command-line-reference)
# Contrilab
