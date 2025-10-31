import { Locator, Page } from "playwright/test";
import { BasePage } from "../Pages/BasePage";

export class RegisterPageElements extends BasePage {
    // This class contains all element locators for Register Page

    /* ───────────── Input fields ───────────── */
    // First Name
    readonly firstName: string = "xpath=//input[@id='customer.firstName']";
    // Last Name
    readonly lasttName: string = "xpath=//input[@id='customer.lastName']";
    // Address
    readonly address: string = "xpath=//input[@id='customer.address.street']";
    // City
    readonly city: string = "xpath=//input[@id='customer.address.city']";
    // State
    readonly state: string = "xpath=//input[@id='customer.address.state']";
    // Zip Code
    readonly zipCode: string = "xpath=//input[@id='customer.address.zipCode']";
    // Phone #
    readonly phoneNumber: string = "xpath=//input[@id='customer.phoneNumber']";
    // SSN
    readonly ssn: string = "xpath=//input[@id='customer.ssn']";
    // Username
    readonly userName: string = "xpath=//input[@id='customer.username']";
    // Password
    readonly password: string = "xpath=//input[@id='customer.password']";
    // Confirm password
    readonly confirmPassword: string = "xpath=//input[@id='repeatedPassword']";

    /* ───────────── Buttons ───────────── */
    // Register
    readonly registerBtn: string = "xpath=//input[@value='Register']";
    // Log Out
    readonly logOutBtn: string = '//a[text()="Log Out"]';


    /* ───────────── Text Fields ───────────── */
    readonly accountCreatedSuccessfullyText: string = "//p[text()='Your account was created successfully. You are now logged in.']";
}