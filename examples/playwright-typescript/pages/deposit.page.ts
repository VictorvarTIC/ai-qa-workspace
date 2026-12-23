import { Page, Locator, expect } from '@playwright/test';

/**
 * Page object for a fictional deposit form.
 * Selectors live here so a UI change is a one-line fix, not a sweep across specs.
 */
export class DepositPage {
  readonly page: Page;
  readonly amount: Locator;
  readonly submit: Locator;
  readonly error: Locator;
  readonly success: Locator;

  constructor(page: Page) {
    this.page = page;
    this.amount = page.getByLabel('Amount');
    this.submit = page.getByRole('button', { name: 'Deposit' });
    this.error = page.getByRole('alert');
    this.success = page.getByText('Deposit accepted');
  }

  async open(): Promise<void> {
    await this.page.goto('/deposit');
  }

  async submitAmount(value: string): Promise<void> {
    await this.amount.fill(value);
    await this.submit.click();
  }

  async expectAccepted(): Promise<void> {
    await expect(this.success).toBeVisible();
  }

  async expectRejected(): Promise<void> {
    await expect(this.error).toBeVisible();
  }
}
