import { Page, expect } from "@playwright/test";

/**
 * Common test utilities for Contrilab e2e tests
 */

export const TEST_USERS = {
  valid: {
    email: "test@example.com",
    password: "TestPassword123!",
    name: "Test User",
  },
  invalid: {
    email: "invalid@example.com",
    password: "wrongpassword",
    name: "Invalid User",
  },
} as const;

export class AuthHelpers {
  constructor(private page: Page) {}

  async navigateToSignIn() {
    await this.page.goto("/auth/signin");
    await expect(this.page).toHaveURL("/auth/signin");
  }

  async navigateToSignUp() {
    await this.page.goto("/auth/signup");
    await expect(this.page).toHaveURL("/auth/signup");
  }

  async signIn(email: string, password: string) {
    await this.navigateToSignIn();

    // Fill in the sign-in form using proper selectors
    await this.page.fill("input#email", email);
    await this.page.fill("input#password", password);

    // Submit the form
    await this.page.click('button[type="submit"]');
  }

  async signUp(name: string, email: string, password: string) {
    await this.navigateToSignUp();

    // Fill in the sign-up form using proper selectors
    await this.page.fill("input#name", name);
    await this.page.fill("input#email", email);
    await this.page.fill("input#password", password);
    await this.page.fill("input#confirmPassword", password);

    // Submit the form
    await this.page.click('button[type="submit"]');
  }

  async signOut() {
    // Look for user dropdown or sign out button
    await this.page.click('[data-testid="user-dropdown"]');
    await this.page.click('[data-testid="sign-out-button"]');
  }

  async expectToBeSignedIn() {
    await expect(this.page).toHaveURL(/\/$/);
  }

  async expectToBeSignedOut() {
    // Expect to be redirected to sign-in page or home page
    await expect(this.page).toHaveURL(/\/(auth\/signin|$)/);
  }
}

export class PageHelpers {
  constructor(private page: Page) {}

  async waitForPageLoad() {
    await this.page.waitForLoadState("networkidle");
  }

  async takeScreenshot(name: string) {
    await this.page.screenshot({
      path: `test-results/screenshots/${name}.png`,
      fullPage: true,
    });
  }

  async expectPageTitle(title: string) {
    await expect(this.page).toHaveTitle(title);
  }

  async expectElementVisible(selector: string) {
    await expect(this.page.locator(selector)).toBeVisible();
  }

  async expectElementHidden(selector: string) {
    await expect(this.page.locator(selector)).toBeHidden();
  }
}
