import { BasePage, expect } from './base-page.js';
import { LoginPage } from './login-page.js';

export class HomePage extends BasePage {
  logoBtn = this.page.locator('//div[@id="logo"]');
  categoryBtn = this.page.locator('//div[@id="search"]//button[contains(.,"Danh mục")]');
  searchInput = this.page.locator('//input[@name="search"]');
  searchBtn = this.page.locator('//button[@title="Tìm kiếm" and @type="submit"]');
  cartBtn = this.page.locator('//div//a[@href="/gio-hang"]');
  accountBtnLogged = this.page.locator('//div[@class="User_userWrap__pmbyc"]');
  accountBtnUnlogged = this.page.locator('//div[@class="User_userWrap__pmbyc"]//button[@title="Đăng ký / Đăng nhập"]');
  logoutBtn = this.page.locator('//span[contains(text(),"Đăng xuất")]');
  confirmLogoutBtn = this.page.locator('//button[@text="Đăng xuất"]');
  accountSettingBtn = this.page.locator('//div[@class="User_userWrap__pmbyc"]//a[@href="/tai-khoan"]');
  accountSettingTitle = this.page.locator('//h3[contains(text(),"Thông tin cá nhân")]');
  phoneHeaderCategory = this.page.locator('//div[@id="menuHeader"]//a[@href="/dien-thoai"]');
  firstProductCard = this.page.locator('(//div[@class="ProductCard_cardInfo__r8zG4"]/h3)[1]');
  closePositionPopup = this.page.locator('//button[contains(.,"Để sau")]');

  async goToCartPage() {
    await this.page.waitForTimeout(2000);
    await this.cartBtn.click();
    await expect(this.page).toHaveURL('/gio-hang', { timeout: 10000 });
  }

  async goToHomePage() {
    await this.page.waitForTimeout(2000);
    await this.logoBtn.click();
    await expect(this.page).toHaveURL('/');
  }
  async closeAutoPositionPopupIfExist() {
    await this.closePositionPopup.isVisible({ timeout: 6000 });
    await this.closePositionPopup.click();
  }

  async verifyUserLoggedIn() {
    await expect(this.accountBtnLogged).toBeVisible({ timeout: 15000 });
  }

  async navigateToAccountLoginPage() {
    const [popup] = await Promise.all([this.page.waitForEvent('popup'), this.page.waitForTimeout(5000), this.accountBtnUnlogged.click()]);

    this.page.waitForTimeout(3000);
    await popup.waitForLoadState('domcontentloaded');
    this.page.waitForTimeout(3000);
    await expect(popup).toHaveURL(/accounts\.fpt\.vn/);

    return new LoginPage(popup, this.page);
  }

  async navigateToAccountSettingPage() {
    await this.page.waitForTimeout(2000);
    await this.accountBtnLogged.waitFor({ state: 'visible' });
    await this.accountBtnLogged.hover({ force: true });
    await this.page.waitForTimeout(4000); //wait for dropdown to appear
    await this.accountSettingBtn.waitFor({ state: 'visible' });
    await this.accountSettingBtn.click();
    await expect(this.accountSettingTitle).toBeVisible({ timeout: 10000 });
  }
  //phần này có nên dùng chung cho check tài khoản khi login thành công k nhỉ

  async searchProductInHomePage(productName: string) {
    await this.searchInput.fill(productName);
    await this.searchBtn.click();
    // Wait for redirect
    await this.page.waitForLoadState('domcontentloaded');
    const pattern = new RegExp(`/tim-kiem\\?s=${productName.replace(/\s+/g, '(\\+|%20)')}`);
    await this.page.waitForTimeout(3000);
    await expect(this.page).toHaveURL(pattern);
  }

  async navigateToCategoryPage() {
    await this.categoryBtn.waitFor({ state: 'visible' });
    await this.categoryBtn.click();
    await expect(this.phoneHeaderCategory).toBeVisible({ timeout: 10000 });
    await this.phoneHeaderCategory.click();
    await expect(this.page).toHaveURL('/dien-thoai', { timeout: 10000 });
    // await expect(this.page).toHaveURL(/.*\/dien-thoai$/, { timeout: 10000 });
  }

  async navigateToCartPage() {
    await this.cartBtn.click();
    await expect(this.page).toHaveURL('/gio-hang', { timeout: 10000 });
  }

  async logoutUser() {
    await this.accountBtnLogged.waitFor({ state: 'visible' });
    await this.accountBtnLogged.click();
    await this.logoutBtn.waitFor({ state: 'visible' });
    await this.logoutBtn.click();
    await this.confirmLogoutBtn.waitFor({ state: 'visible' });
    await this.confirmLogoutBtn.click();
    await expect(this.page).toHaveURL('/', { timeout: 10000 });
    await expect(this.page).toHaveURL('/');
  }
}
