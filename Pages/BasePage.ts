// This is a BasePage. Class is protected, only extending classes can access it
import { Page, Locator, expect, BrowserContext, chromium } from "playwright/test";

export abstract class BasePage {

    constructor(protected readonly page: Page) {

    }

    // Navigate to specific URL
    protected async goToUrl(path: string) {
        // const browser:BrowserContext = await chromium.launchPersistentContext('', {headless: false, channel:'chrome'});
        // const page:Page = await browser.newPage();
        await this.page.goto(path);
    }



  /* ───────────── Utility ───────────── */
  // Cast a string selector or Locator-like object to a Locator
  protected toLocator(selector: string | Locator): Locator {
    return typeof selector === 'string'
      ? this.page.locator(selector)   // string → Locator
      : selector;                     // already a Locator
  }

  // Click on method
  protected async basePageClick(selector: string | Locator) {
    await this.toLocator(selector).click();
  }

  // Fill method
  protected async basePageFill(selector: string | Locator, value: string) {
    await this.toLocator(selector).fill(value);
  }

  // Expecting locator to be visible
  protected async basePageExpectVisible(selector: string | Locator) {
    await expect(this.toLocator(selector)).toBeVisible();
  }

}