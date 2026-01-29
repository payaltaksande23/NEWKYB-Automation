import { Page, expect } from '@playwright/test';
import { HomeLocators } from '../locators/home.locators';

export class HomePage {
  constructor(private page: Page) {}

  async verifyLoaded() {
    // Wait until the BMS card is visible
    // Assertion: BMS card visible after login
    await expect(
      this.page.getByText(HomeLocators.bmsCardText)
    ).toBeVisible({ timeout: 20000 });
  }

  async clickBMSAndGoToDashboard() {
    // Step 1: Click the BMS card
    await this.page
      .getByText(HomeLocators.bmsCardText)
      .click();

    // Step 2: Click on "Go to Dashboard" button
    const goToDashboard = this.page.getByRole('button', {
      name: HomeLocators.goToDashboardButton
    });

    await goToDashboard.waitFor({ state: 'visible' });
    await goToDashboard.click();
  }
}



