import { expect } from '@playwright/test';

export class BasePage {
  constructor(page) {
    this.page = page;
  }

  async goto(url) {
    await this.page.goto(url);
    await this.page.waitForLoadState('networkidle');
  }

  async click(locator) {
    await this.page.locator(locator).click();
  }

  async fill(locator, value) {
    await this.page.locator(locator).fill(value);
  }

//   async clickByRole(role, options) {
//     await this.page.getByRole(role, options).click();
//   }

  async clickByRole(role, options) {
    await this.page.getByRole(role, options).click();
  }

  async clickByText(text, options = {}) {
    await this.page.getByText(text, options).click();
  }

  async fillByRole(role, options, value) {
    await this.page.getByRole(role, options).fill(value);
  }

  async expectText(locator, text, options) {
    await expect(this.page.locator(locator)).toContainText(text, options);
  }

  async expectTextVisible(text, options = {}) {
    await expect(this.page.getByText(text, options)).toBeVisible();
  }

  async isVisible(locator) {
    return await this.page.locator(locator).isVisible();
  }

  async count(locator) {
    return await this.page.locator(locator).count();
  }
}
