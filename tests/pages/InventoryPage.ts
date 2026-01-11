import type { Page, Locator } from "@playwright/test";

export class InventoryPage {
  readonly page: Page;
  private readonly inventoryItem: Locator;
  private readonly pageHeader: Locator;
  private readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.inventoryItem = page.locator('[data-test="inventory-item"]');
    this.pageHeader = page.locator('[data-test="header-container"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  }

  private getItemLocator(index: number): Locator {
    return this.inventoryItem.nth(index);
  }

  async openInventoryPage(): Promise<void> {
    await this.page.goto("/inventory.html");
    await this.page.waitForLoadState("load");
  }

  async waitForPageLoad(): Promise<void> {
    await this.pageHeader.waitFor({ state: "visible" });
  }

  getPageHeader(): Locator {
    return this.pageHeader;
  }

  async getItemsCount(): Promise<number> {
    return await this.inventoryItem.count();
  }

  getInventoryItems(): Locator {
    return this.inventoryItem;
  }

  async addItemToCart(index: number): Promise<void> {
    const item = this.getItemLocator(index);
    const addToCartButton = item.locator('button[data-test*="add-to-cart"]');
    await addToCartButton.click();
  }

  getCartBadge(): Locator {
    return this.cartBadge;
  }
}
