import { test } from '@playwright/test';
import { Pages } from '../../pages/pages.js';
import data from './data/this.json' with { type: 'json' };

test.beforeEach('Login with valid credentials', async ({ page }) => {
  const pages = Pages(page);

  //Tạm thời lấy link ở đây
  await page.goto('https://www.fptshop.com.vn/');

  // Login with valid credentials
  const loginPage = await pages.homePage.navigateToAccountLoginPage();
  const mainPageAfterLogin = await loginPage.loginWithAvailableAccount();

  const loggedInPages = Pages(mainPageAfterLogin);
  await loggedInPages.homePage.closeAutoPositionPopupIfExist();
  await loggedInPages.homePage.verifyUserLoggedIn();

  // Clear cart before test
  await loggedInPages.homePage.goToCartPage();
  await loggedInPages.productPage.clearCartIfNotEmpty();
  await loggedInPages.homePage.goToHomePage();
});

test.describe('[@Feature-Shopping] Verify Shopping test scenarios', () => {
  // eslint-disable-next-line playwright/expect-expect
  test('[@P1 @Smoke] Verify that the customer is able to place an order with complete information', async ({ page }) => {
    const pages = Pages(page);

    // Navigate to cart page
    await pages.homePage.navigateToCategoryPage();

    // Buying first product
    await pages.productPage.addFirstProductToCart();

    // Navigate to home page
    await pages.homePage.goToHomePage();
  });

  // eslint-disable-next-line playwright/expect-expect
  test('[@P1 @Regression] Verify that the customer is able to search product then place an order with complete information', async ({ page }) => {
    const pages = Pages(page);

    // Search product from home page
    await pages.homePage.searchProductInHomePage(data.itemName);

    // Buying first product
    await pages.productPage.addFirstProductToCart();

    // Navigate to home page
    await pages.homePage.goToHomePage();
  });
});
