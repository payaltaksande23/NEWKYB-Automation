import { Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { OneloginPage } from '../pages/Onelogin.Page';
import { getCredentials } from '../utils/testData';
import { timeLog } from 'node:console';
import { setTimeout } from 'node:timers/promises';
import { TIMEOUT } from 'node:dns';

export async function loginAndLandOnHome(page: Page) {
  const loginPage = new LoginPage(page);
  const oneloginPage = new OneloginPage(page);

  await loginPage.open();

  // Fetch credentials based on ENV
  const creds = getCredentials();

  try {
    await loginPage.login(creds.email, creds.password);

    // Assert Home page is loaded after login
    await oneloginPage.verifyLoaded();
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
  
  await oneloginPage.clickBMSAndGoToDashboard();
  await oneloginPage.verifyLoaded();
}
