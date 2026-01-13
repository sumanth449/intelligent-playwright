import { Page, Locator } from '@playwright/test';

export class SearchPage {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  public async goto(): Promise<void> {
    await this.page.goto('/');
    // Handle login popup if it appears
    await this.dismissLoginPopup();
  }

  public async searchProduct(query: string): Promise<void> {
    const searchInput = this.searchBar();
    await searchInput.fill(query);
    await searchInput.press('Enter');
    // Wait for search results to load (generic selector for product cards)
    await this.page.waitForSelector('div[data-id]', { timeout: 10000 });
  }

  public productListItems(): Locator {
    // Flipkart uses data-id attribute to uniquely identify product cards
    return this.page.locator('div[data-id]');
  }

  private async dismissLoginPopup(): Promise<void> {
    // Wait for the popup close button and click it if it appears
    const closeButton = this.page.locator('span._30XB9F');
    try {
      await closeButton.click({ timeout: 5000 });
    } catch {
      // Popup may not appear, continue
    }
  }

  private searchBar(): Locator {
    return this.page.locator('input[name="q"]');
  }
}