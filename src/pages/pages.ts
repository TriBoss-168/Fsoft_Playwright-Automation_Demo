import { Page } from '@playwright/test';
import { HomePage } from './home-page.js';
import { ProductPage } from './product-page.js';

export const Pages = (page: Page) => {
  return {
    homePage: new HomePage(page),
    productPage: new ProductPage(page),
  };
};
