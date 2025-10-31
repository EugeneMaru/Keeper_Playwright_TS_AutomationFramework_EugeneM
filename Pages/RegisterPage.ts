import { BasePage } from "./BasePage";
import { expect, Expect, Page } from "playwright/test";
import { RegisterPageElements } from "../PageObjects/RegisterPageElements";
import { LoginPageElements } from "../PageObjects/LoginPageElements";

export class RegisterPage extends BasePage {

    // Oppening register page
    async openRegisterPage() {
        await this.goToUrl('/register.htm');
    }

    // Creating object from RegisterPageElements and LoginPageElements class
    private registerPageElements: RegisterPageElements;
    private loginPageElements: LoginPageElements;

    constructor(page: Page) {
    super(page);
    this.registerPageElements = new RegisterPageElements(page);
    this.loginPageElements = new LoginPageElements(page);
  }

    
    // Filling up all required information and click on Register button
     async enterRegistrationInfo(firstName: string, lastName: string, address: string, city: string,
                                 state: string, zipCode: string, phoneNumber: string, ssn: string, 
                                 username: string, password: string, confirmPassword: string) {
        // First Name                            
        await this.basePageFill(this.page.locator(this.registerPageElements.firstName), firstName);
        // Last Name
        await this.basePageFill(this.page.locator(this.registerPageElements.lasttName), lastName);
        // Address
        await this.basePageFill(this.page.locator(this.registerPageElements.address), address);
        // City
        await this.basePageFill(this.page.locator(this.registerPageElements.city), city);
        // State
        await this.basePageFill(this.page.locator(this.registerPageElements.state), state);
        // Zip Code
        await this.basePageFill(this.page.locator(this.registerPageElements.zipCode), zipCode);
        // Phone #
        await this.basePageFill(this.page.locator(this.registerPageElements.phoneNumber), phoneNumber);
        // SSN
        await this.basePageFill(this.page.locator(this.registerPageElements.ssn), ssn);
        // Username
        await this.basePageFill(this.page.locator(this.registerPageElements.userName), username);
        // Password
        await this.basePageFill(this.page.locator(this.registerPageElements.password), password);
        // Confirm Password
        await this.basePageFill(this.page.locator(this.registerPageElements.confirmPassword), confirmPassword);
        
        // Clicking on Register button
        await this.basePageClick(this.registerPageElements.registerBtn);
    }

    // Verifying if account has been created successfully
    async isAccountCreated() {
        await expect(this.page.locator(this.registerPageElements.accountCreatedSuccessfullyText)).toContainText('Your account was created successfully. You are now logged in.');
    }

    // Logging out
    async loggingOut() {
        await this.basePageClick(this.registerPageElements.logOutBtn);
        await expect(this.page.locator(this.loginPageElements.customerLoginText)).toContainText('Customer Login');
    }

}