import { expect, test } from '@playwright/test';
import { LoginPage } from '../src/pages/login.page';

const invalidUser = 'nonexistent.user';
const invalidPass = 'BadPassword!123';

test.describe('DemoQA login page tests', () => {
  test('should load the login page from URL', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await expect(page).toHaveURL(/.*\/login/);
    await expect(login.usernameInput).toBeVisible();
    await expect(login.passwordInput).toBeVisible();
  });

  test('should display new user button', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await expect(login.newUserButton).toBeVisible();
  });

  test('should show validation when username is missing', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.passwordInput.fill(invalidPass);
    await login.loginButton.click();
    await expect(page.locator('#name')).toContainText('Please fill out this field.');
  });

  test('should show validation when password is missing', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.usernameInput.fill(invalidUser);
    await login.loginButton.click();
    await expect(page.locator('#name')).toContainText('Please fill out this field.');
  });

  test('should fail login with invalid credentials', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(invalidUser, invalidPass);
    await expect(page.locator('#name')).toContainText('Invalid username or password!');
  });

  test('should preserve username after failed login', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(invalidUser, invalidPass);
    await expect(login.usernameInput).toHaveValue(invalidUser);
  });

  test('should keep password hidden when typed', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.passwordInput.fill(invalidPass);
    await expect(login.passwordInput).toHaveAttribute('type', 'password');
  });

  test('should display login page title text', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await expect(page.locator('.main-header')).toHaveText('Login');
  });

  test('should navigate to signup page when New User is clicked', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.newUserButton.click();
    await expect(page).toHaveURL(/.*\/register/);
  });
});
