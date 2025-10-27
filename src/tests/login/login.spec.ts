import { expect, test } from '@playwright/test';
import { Pages } from '../../pages/pages.js';
import data from './data/this.json' with { type: 'json' };

test.describe('[@Feature-Login] Verify Login test scenarios', () => {
  test('[@P1 @Smoke] Verify user login with valid credentials and logout successfully', async ({ page }) => {
    const pages = Pages(page);

    //Tạm thời lấy link ở đây
    await page.goto('https://www.fptshop.com.vn/');

    // Login with valid credentials
    const loginPage = await pages.homePage.navigateToAccountLoginPage();
    const mainPageAfterLogin = await loginPage.loginWithAvailableAccount();

    const loggedInPages = Pages(mainPageAfterLogin);
    await loggedInPages.homePage.closeAutoPositionPopupIfExist();
    await loggedInPages.homePage.verifyUserLoggedIn();

    // Navigate to account setting page
    //Cái này đang phân vân có nên tách ra từ trang home page hay ko vì hiện tại hàm này có expect
    await loggedInPages.homePage.navigateToAccountSettingPage();

    // Logout to page
    await loggedInPages.homePage.logoutUser();
    await expect(mainPageAfterLogin).toHaveURL('/');
  });

  test('[@P1 @Regression] Verify user is unable to login with invalid credentials', async ({ page }) => {
    const pages = Pages(page);
    //Tạm thời lấy link ở đây
    await page.goto('https://www.fptshop.com.vn/');

    // Login with invalid credentials
    const loginPages = await pages.homePage.navigateToAccountLoginPage();
    await loginPages.verifyLoginPageOpened();
    await loginPages.loginWithAnotherAccount();
    await loginPages.loginWithCredentials(data.invalidData.phoneNumber);
    // await expect(page).not.toHaveURL('/');

    // Verify error message displayed
    await expect(loginPages.errorMessage).toContainText(data.errorMessage, { timeout: 10000 });
  });
});
