import { Page } from '@playwright/test';
import { LoginLocators } from '../locators/login.locators';
import { getLoginUrl } from '../utils/env';

export class LoginPage {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto(getLoginUrl(), { waitUntil: 'networkidle' });
  }

  async login(email: string, password: string) {
    const emailField = this.page.getByRole('textbox', {
      name: LoginLocators.emailLabel
    });

    const passwordField = this.page.getByRole('textbox', {
      name: LoginLocators.passwordLabel
    });

    const loginBtn = this.page.getByRole('button', {
    name: LoginLocators.loginButtonText
    });

    await emailField.waitFor({ state: 'visible' });
    await emailField.fill(email);

    await passwordField.waitFor({ state: 'visible' });
    await passwordField.fill(password);

    await loginBtn.click();
  }
}
