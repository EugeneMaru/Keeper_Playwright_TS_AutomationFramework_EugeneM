import { AccountPageElements } from "../PageObjects/AccountPageElements";
import { LoginPageElements } from "../PageObjects/LoginPageElements";
import { BasePage } from "./BasePage";
import { expect, Expect, Page } from "playwright/test";

export class AccountPage extends BasePage {
    // Creating object from AccountPageElements class
        private accountPageElements: AccountPageElements;
    
        constructor(page: Page) {
        super(page);
        this.accountPageElements = new AccountPageElements(page);
      }

    // Verifying if logged in successfully
    async isLoggedIn() {
        await expect(this.page.locator(this.accountPageElements.customerLoginText)).toContainText('Accounts Overview');
    }

}