import { Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';

export async function loginAndLandOnHome(page: Page) {
  const loginPage = new LoginPage(page);
  const homePage = new HomePage(page);

  await loginPage.open();

  await loginPage.login(
    process.env.TEST_EMAIL || 'lindawilliams@enliteresearch.com',
    process.env.TEST_PASSWORD || 'Linda@123'
  );

  await homePage.verifyLoaded();
  await homePage.clickBMSAndGoToDashboard();
}

