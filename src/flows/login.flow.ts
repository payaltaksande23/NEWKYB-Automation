import { Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { getCredentials } from '../utils/testData';

export async function loginAndLandOnHome(page: Page) {
  const loginPage = new LoginPage(page);
  const homePage = new HomePage(page);

  await loginPage.open();

  // Fetch credentials based on ENV
  const creds = getCredentials();

  try {
    await loginPage.login(creds.email, creds.password);

    // Assert Home page is loaded after login
    await homePage.verifyLoaded();
  } 
  
  catch (error) {
    // Screenshot for debugging login failures
    await page.screenshot({
      path: `reports/login-failure-${Date.now()}.png`,
      fullPage: true
    });

    throw error;
  }

  // Continue post-login flow
  await homePage.clickBMSAndGoToDashboard();
}
