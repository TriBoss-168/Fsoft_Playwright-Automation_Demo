import { Page } from '@playwright/test';
import { LoginPage } from './login-page.js';
import { InventoryPage } from './inventory-page.js';
import { CartPage } from './cart-page.js';

export const Pages = (page: Page) => {
  return {
    loginPage: new LoginPage(page),
    inventoryPage: new InventoryPage(page),
    cartPage: new CartPage(page),
  };
};
