import { LoginPageElements } from "../PageObjects/LoginPageElements";
import { BasePage } from "./BasePage";
import { expect, Expect, Page } from "playwright/test";

export class LoginPage extends BasePage {
    // Oppening login page
    async openLoginPage() {
        await this.goToUrl('/login.htm');
    }

     // Creating object from LoginPageElements class
        private loginPageElements: LoginPageElements;
    
        constructor(page: Page) {
        super(page);
        this.loginPageElements = new LoginPageElements(page);
      }

    // Log in method
    async userLogin(username: string, password: string) {
        await this.basePageFill(this.page.locator(this.loginPageElements.userName), username);
        await this.basePageFill(this.page.locator(this.loginPageElements.password), password);
        await this.basePageClick(this.loginPageElements.loginBtn);
    }

    // Assert failed login message
    async assertFailedUsername() {
        await this.basePageExpectVisible(this.page.locator("xpath=//h1[contains(text(), 'Accounts Overview')]"));
        await expect(this.page.locator(this.loginPageElements.loginFailedText)).toContainText('The username and password could not be verified.');
    }

    async isFailedLogginMessagePresent() {
        await expect(this.page.locator(this.loginPageElements.loginFailedText)).toContainText('The username and password could not be verified.')
    }

}