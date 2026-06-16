import { Page, expect } from '@playwright/test';
import { OneloginLocators } from '../locators/onelogin.locators';
import { TIMEOUT } from 'node:dns';
import { timeLog } from 'node:console';

export class OneloginPage {
  constructor(private page: Page) {}

  async verifyLoaded() {
    // Wait until the BMS card is visible
    // Assertion: BMS card visible after login
    await expect(
      this.page.getByText(OneloginLocators.bmsCardText)
    ).toBeVisible({ timeout: 20000 });
  }

  async clickBMSAndGoToDashboard() {
    // Step 1: Click the BMS card
    await this.page
      .getByText(OneloginLocators.bmsCardText)
      .click();

    // Step 2: Click on "Go to Dashboard" button
    const goToDashboard = this.page.getByRole('button', {
      name: OneloginLocators.goToDashboardButton
    });

    await goToDashboard.waitFor({ state: 'visible' });
    await goToDashboard.click();
  }
}



