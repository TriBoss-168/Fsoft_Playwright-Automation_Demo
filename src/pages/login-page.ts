import { Page } from '@playwright/test';
import { BasePage, expect } from './base-page.js';

export class LoginPage extends BasePage {
  phoneNumberInput = this.page.locator('//input[@id="username"]');
  loginButton = this.page.locator('//a[@onclick="GoToPassword()"]');
  errorMessage = this.page.locator('//span[@id="error-statement"]');
  continueLoginWithButton = this.page.locator('//div[@class="info"]');
  anotherAccountLink = this.page.locator('//a[contains(text(),"Đăng nhập tài khoản khác")]');

  mainPage: Page;
  constructor(popupPage: Page, mainPage: Page) {
    super(popupPage);
    this.mainPage = mainPage;
  }

  async verifyLoginPageOpened() {
    await expect(this.page).toHaveURL(/.*accounts\.fpt\.vn\/sso\/Auth.*/, { timeout: 20000 });
  }

  async loginWithCredentials(phoneNumber: string) {
    await this.phoneNumberInput.fill(phoneNumber);
    await this.page.waitForTimeout(2000);
    await this.loginButton.click();
  }

  async loginWithAvailableAccount() {
    await expect(this.continueLoginWithButton).toBeVisible({ timeout: 10000 });
    await this.continueLoginWithButton.click();
    await this.page.waitForEvent('close', { timeout: 15000 });
    await expect(this.mainPage.locator('//div[@class="User_userWrap__pmbyc"]')).toBeVisible({ timeout: 20000 });
    return this.mainPage;
  }

  async loginWithAnotherAccount() {
    await expect(this.anotherAccountLink).toBeVisible({ timeout: 10000 });
    await this.anotherAccountLink.click();
  }
}
