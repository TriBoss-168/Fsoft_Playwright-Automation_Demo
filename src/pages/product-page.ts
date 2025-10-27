import { BasePage, expect } from './base-page.js';

export class ProductPage extends BasePage {
  firstProductCard = this.page.locator('div.ProductCard_cardInfo__r8zG4 h3 a').first();
  detailProductCardTitle = this.page.locator('//div[@id="ThongTinSanPham"]//h1');
  buyInCartBtn = this.page.locator('//div[@id="detail-buying-btns"]//button[contains(.,"Mua ngay")]');
  clearCartBtn = this.page.locator('//button[@title="Xoá sản phẩm đã chọn"]');
  confirmClearCartBtn = this.page.locator('//div[contains(@class, "Popup_wrapper") and not(contains(@class, "hidePopup"))]//button[.//span[text()="Xóa"]]');
  checkoutBtn = this.page.locator('//button[contains(., "Xác nhận")]');
  cartTitle = this.page.locator('//p[contains(text(),"Thông tin")]');
  deliveryTimeChangeBtn = this.page.locator('//span[contains(text(),"Thời gian giao")]/following-sibling::span');
  setTimeBtn = this.page.locator('//div[contains(text(),"Đặt lại thời gian")]');
  cashOnDeliveryRbtn = this.page.locator('//input[@value="cod"]/ancestor::div[2]');
  buyBtn = this.page.locator('//button[contains(.,"Đặt hàng")]');

  async clearCartIfNotEmpty() {
    await this.page.waitForTimeout(2000);
    if (await this.clearCartBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
      await this.clearCartBtn.click();
      await expect(this.confirmClearCartBtn).toBeVisible({ timeout: 10000 });
      await this.confirmClearCartBtn.click();
    }
  }

  async addFirstProductToCart() {
    await this.page.waitForTimeout(3000);
    await this.firstProductCard.waitFor({ state: 'visible' });

    const productCardTitle = (await this.firstProductCard.textContent())?.trim() || '';
    await this.firstProductCard.click();

    await this.detailProductCardTitle.waitFor({ state: 'visible' });
    const detailProductTitle = (await this.detailProductCardTitle.textContent())?.trim() || '';

    if (!detailProductTitle.toLowerCase().includes(productCardTitle.toLowerCase())) {
      throw new Error('Product title does not match between listing and detail page');
    }
    await this.page.waitForTimeout(2000);
    await this.buyInCartBtn.click();
    await expect(this.cartTitle).toBeVisible({ timeout: 10000 });
    await this.checkoutBtn.click();
    await this.deliveryTimeChangeBtn.waitFor({ state: 'visible' });
    await this.deliveryTimeChangeBtn.click();
    await this.page.waitForTimeout(2000);
    await this.setTimeBtn.click();
    await this.page.waitForTimeout(3000);
    await this.cashOnDeliveryRbtn.click();
    await expect(this.buyBtn).toBeVisible({ timeout: 10000 });
  }
}
