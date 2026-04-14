import { expect, test } from '@playwright/test';
import { BookStorePage } from '../src/pages/bookstore.page';

const knownBook = 'Git Pocket Guide';

test.describe('DemoQA Book Store - book listing and search', () => {
  test.beforeEach(async ({ page }) => {
    const bookstore = new BookStorePage(page);
    await bookstore.goto();
  });

  test('should load the Book Store page', async ({ page }) => {
    await expect(page).toHaveURL(/.*\/books/);
    await expect(page.locator('div.main-header, h1')).toContainText('Book Store');
  });

  test('should display book table rows', async ({ page }) => {
    const bookstore = new BookStorePage(page);
    await bookstore.expectBookCount(8);
  });

  test('should search a book by title successfully', async ({ page }) => {
    const bookstore = new BookStorePage(page);
    await bookstore.search(knownBook);
    await bookstore.expectBookCount(1);
    await expect(page.locator('table tbody tr td:nth-child(2) a')).toHaveText(knownBook);
  });

  test('should clear the search field and restore all books', async ({ page }) => {
    const bookstore = new BookStorePage(page);
    await bookstore.search('Git');
    await bookstore.expectBookCount(1);
    await bookstore.search('');
    await bookstore.expectBookCount(8);
  });

  test('should return no data for a missing book', async ({ page }) => {
    const bookstore = new BookStorePage(page);
    await bookstore.search('ThisShouldNotExist');
    await bookstore.expectNoBooks();
  });

  test('should open a book detail page from the list', async ({ page }) => {
    const bookstore = new BookStorePage(page);
    await bookstore.openBookByTitle(knownBook);
    await expect(page).toHaveURL(/.*\/books\?book=/);
    await expect(page.locator('#title-wrapper')).toContainText(knownBook);
  });

  test('should verify the first book title appears in the book table', async ({ page }) => {
    const bookstore = new BookStorePage(page);
    const firstTitle = await bookstore.firstBookTitle();
    await expect(firstTitle.length).toBeGreaterThan(0);
  });

  test('should not show login form on books page', async ({ page }) => {
    await expect(page.locator('#userName')).toHaveCount(0);
  });

  test('should navigate to profile page and redirect to login when unauthorized', async ({ page }) => {
    const bookstore = new BookStorePage(page);
    await bookstore.goToProfile();
    await expect(page).toHaveURL(/.*\/login/);
  });
});

test.describe('DemoQA Book Store - book details and navigation', () => {
  test('should show author and publisher on book detail page', async ({ page }) => {
    const bookstore = new BookStorePage(page);
    await bookstore.openBookByTitle(knownBook);
    await expect(page.locator('#author-wrapper')).toContainText('Richard E. Silverman');
    await expect(page.locator('#publisher-wrapper')).toBeVisible();
  });

  test('should allow viewing details for All Children Books', async ({ page }) => {
    const bookstore = new BookStorePage(page);
    await bookstore.openBookByTitle('Learning JavaScript Design Patterns');
    await expect(page.locator('#title-wrapper')).toContainText('Learning JavaScript Design Patterns');
  });

  test('should verify book detail page back button returns to store page', async ({ page }) => {
    const bookstore = new BookStorePage(page);
    await bookstore.openBookByTitle(knownBook);
    await page.goBack();
    await expect(page).toHaveURL(/.*\/books/);
  });

  test('should verify search is case-insensitive', async ({ page }) => {
    const bookstore = new BookStorePage(page);
    await bookstore.search('gIt pOcKeT gUiDe');
    await bookstore.expectBookCount(1);
  });

  test('should filter books by partial title', async ({ page }) => {
    const bookstore = new BookStorePage(page);
    await bookstore.search('JavaScript');
    await expect(page.locator('table tbody tr td:nth-child(2) a')).toHaveText(/JavaScript/);
  });

  test('should verify search field placeholder text', async ({ page }) => {
    await expect(page.locator('#searchBox')).toHaveAttribute('placeholder', 'Type to search');
  });

  test('should keep search terms after navigating back from details', async ({ page }) => {
    const bookstore = new BookStorePage(page);
    await bookstore.search('Selenium');
    await bookstore.openBookByTitle('Learning JavaScript Design Patterns');
    await page.goBack();
    await expect(page.locator('#searchBox')).toHaveValue('Selenium');
  });
});
