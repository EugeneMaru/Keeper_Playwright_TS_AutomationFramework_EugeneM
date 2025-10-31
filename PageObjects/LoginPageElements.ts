import { Locator, Page } from "playwright/test";
import { BasePage } from "../Pages/BasePage";

export class LoginPageElements extends BasePage {
    // This class contains all element locators for Register Page

    /* ───────────── Input fields ───────────── */

    // Username
    readonly userName: string = "xpath=//input[@name='username']";
    // Password
    readonly password: string = "xpath=////input[@name='password']";


    /* ───────────── Buttons ───────────── */

    // Login
    readonly loginBtn: string = "xpath=//input[@value='Log In']]";
    // Register
    readonly registerBtn: string = "xpath=//a[text()='Register']";

    /* ───────────── Text ───────────── */
    
    // Customer Login
    readonly customerLoginText: string = "//h2[text()='Customer Login']";
    // Error text during invalid credentials
    readonly loginFailedText: string = "//p[contains(text(), 'The username and password could not be verified.')]";
}