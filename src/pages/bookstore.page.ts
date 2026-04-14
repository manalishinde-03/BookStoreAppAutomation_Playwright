import { expect, Locator, Page } from '@playwright/test';

export class BookStorePage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly tableRows: Locator;
  readonly noRowsMessage: Locator;
  readonly profileButton: Locator;
  readonly loginButton: Locator;
  readonly bookTitleLinks: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.locator('#searchBox');
    this.tableRows = page.locator('table tbody tr');
    this.noRowsMessage = page.locator('table tbody tr').filter({ hasText: 'No rows found' });
    this.profileButton = page.locator('a[href="/profile"]');
    this.loginButton = page.locator('button#login');
    this.bookTitleLinks = page.locator('table tbody tr td:nth-child(2) a');
  }

  async goto() {
    await this.page.goto('/books');
  }

  async search(term: string) {
    await this.searchInput.fill(term);
  }

  async expectBookCount(expected: number) {
    await expect(this.tableRows).toHaveCount(expected);
  }

  async expectNoBooks() {
    await expect(this.tableRows).toHaveCount(0);
  }

  async openBookByTitle(title: string) {
    await this.page.locator('table tbody tr td:nth-child(2) a', { hasText: title }).first().click();
  }

  async firstBookTitle() {
    return await this.bookTitleLinks.first().innerText();
  }

  async goToProfile() {
    await this.profileButton.click();
  }
}
