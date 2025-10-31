import { Locator, Page } from "playwright/test";
import { BasePage } from "../Pages/BasePage";

export class AccountPageElements extends BasePage {
    // This class contains all element locators for Account Page

    /* ───────────── Input fields ───────────── */


    /* ───────────── Buttons ───────────── */


    /* ───────────── Text ───────────── */
    
    // Title Account Overview
    readonly customerLoginText: string = "//h1[contains(text(), 'Accounts Overview')]";
}