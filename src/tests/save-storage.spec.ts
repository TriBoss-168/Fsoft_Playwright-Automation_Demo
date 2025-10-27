// import { test, expect } from '@playwright/test';

// test('Save FPT login state to a file', async ({ page }) => {
//   // Tạm thời lấy link ở đây
//   await page.goto('https://www.fptshop.com.vn/');
//   const [loginPage] = await Promise.all([page.waitForEvent('popup'), page.click('//div[@class="User_userWrap__pmbyc"]//button[@title="Đăng ký / Đăng nhập"]')]);

//   await loginPage.waitForLoadState('domcontentloaded');
//   await loginPage.fill('//input[@id="username"]', '0839361003');
//   await loginPage.waitForTimeout(2000);
//   await loginPage.click('//a[@onclick="GoToPassword()"]');
//   await loginPage.waitForTimeout(2000);

//   await loginPage.waitForEvent('close', { timeout: 60000 });

//   const accountBtnLogged = page.locator('//div[@class="User_userWrap__pmbyc"]');
//   await expect(accountBtnLogged).toBeVisible({ timeout: 20000 });
//   await loginPage.context().storageState({ path: 'state/auth.json' });
// });
