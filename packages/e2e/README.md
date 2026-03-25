# E2E Testing with Playwright

This package contains end-to-end tests for authentication flows in the Contrilab application using [Playwright](https://playwright.dev/).

## Getting Started

### Installation

Install dependencies from the root of the monorepo:

```bash
pnpm install
```

**Note**: If you already have Playwright browsers installed globally (via npm), you can skip the browser installation step. Otherwise, install Playwright browsers:

```bash
npx playwright install chromium
```

### Running Tests

#### From the root of the monorepo:

```bash
# Run all e2e tests
pnpm test:e2e

# Run tests in headed mode (with visible browser)
pnpm test:e2e:headed

# Run tests in debug mode
pnpm test:e2e:debug

# Run tests with UI mode
pnpm test:e2e:ui

# Show test report
pnpm test:e2e:report
```

#### From this package directory:

```bash
cd packages/e2e

# Run all tests
pnpm test

# Run tests in headed mode
pnpm test:headed

# Run tests in debug mode
pnpm test:debug

# Run tests with UI mode
pnpm test:ui

# Show test report
pnpm test:report
```

### Running Specific Tests

```bash
# Run tests in a specific file
pnpm test tests/auth/auth.spec.ts

# Run tests matching a pattern
pnpm test --grep "sign-in"

# Run tests in a specific browser
pnpm test --project=chromium

# Run tests in parallel
pnpm test --workers=4
```

## Test Structure

```
packages/e2e/
├── tests/
│   ├── auth/           # Authentication-related tests
│   │   └── auth.spec.ts
│   └── utils/          # Test utilities and helpers
│       └── helpers.ts
├── playwright.config.ts # Playwright configuration
├── global-setup.ts     # Global test setup
└── global-teardown.ts  # Global test teardown
```

## Configuration

The Playwright configuration is in `playwright.config.ts`. Key settings:

- **Base URL**: `http://localhost:3000` (configurable via `NEXT_PUBLIC_APP_URL`)
- **Browsers**: Chrome and Mobile Chrome (focused on auth testing)
- **Retries**: 2 retries on CI, 0 locally
- **Workers**: 1 on CI, auto-detected locally
- **Reporters**: HTML, JSON, JUnit

## Environment Variables

The tests use the following environment variables:

- `NEXT_PUBLIC_APP_URL`: Base URL for the application (default: `http://localhost:3000`)
- `DATABASE_URL`: Database connection string
- `BETTER_AUTH_SECRET`: Authentication secret
- `BETTER_AUTH_URL`: Authentication service URL
- `GITHUB_CLIENT_ID`: GitHub OAuth client ID
- `GITHUB_CLIENT_SECRET`: GitHub OAuth client secret
- `GOOGLE_CLIENT_ID`: Google OAuth client ID
- `GOOGLE_CLIENT_SECRET`: Google OAuth client secret

## Test Utilities

The `tests/utils/helpers.ts` file contains common utilities:

- `AuthHelpers`: Methods for authentication flows
- `PageHelpers`: Common page interaction methods
- `TEST_USERS`: Test user data constants

## Writing Tests

### Example Test

```typescript
import { test, expect } from "@playwright/test";
import { AuthHelpers } from "../utils/helpers";

test.describe("My Feature", () => {
  test("should do something", async ({ page }) => {
    const auth = new AuthHelpers(page);

    await page.goto("/my-page");
    await expect(page.locator("h1")).toContainText("Expected Title");
  });
});
```

### Best Practices

1. **Use descriptive test names** that explain the behavior being tested
2. **Keep tests independent** - each test should be able to run in isolation
3. **Use page object patterns** via helper classes for common interactions
4. **Test both happy path and error cases**
5. **Use proper waiting strategies** - prefer `waitForLoadState` over fixed waits
6. **Clean up after tests** - use `beforeEach`/`afterEach` hooks when needed

## CI/CD Integration

Tests run automatically in GitHub Actions on:

- Push to `main` or `develop` branches
- Pull requests to `main` or `develop` branches

The CI pipeline:

1. Installs dependencies
2. Installs Playwright browsers
3. Sets up a test database
4. Runs database migrations
5. Executes all e2e tests
6. Uploads test results and screenshots

## Debugging Tests

### Local Debugging

```bash
# Run tests in debug mode
pnpm test:debug

# Run with headed browser to see what's happening
pnpm test:headed

# Use VS Code debugger
# Set breakpoints in your test files and run "Debug Playwright Tests" configuration
```

### CI Debugging

When tests fail in CI:

1. Check the uploaded test reports in GitHub Actions artifacts
2. Download and view screenshots/videos of failed tests
3. Review the console logs in the CI output

## Troubleshooting

### Common Issues

1. **Browser not found**: Run `pnpm install-browsers`
2. **Tests timing out**: Increase timeout in `playwright.config.ts`
3. **Flaky tests**: Add proper wait conditions and retry logic
4. **Database issues**: Ensure test database is set up correctly

### Performance

- Tests run in parallel by default (disabled on CI for stability)
- Use `test.describe.configure({ mode: 'serial' })` for dependent tests
- Consider using `test.slow()` for longer-running tests

## Related Documentation

- [Playwright Documentation](https://playwright.dev/docs/intro)
- [Best Practices](https://playwright.dev/docs/best-practices)
- [Debugging Guide](https://playwright.dev/docs/debug)
