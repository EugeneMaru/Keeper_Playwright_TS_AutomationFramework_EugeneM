import { Page } from "playwright/test";
import { LoginPage } from "./LoginPage";
import { RegisterPage } from "./RegisterPage";
import { LoginPageElements } from "../PageObjects/LoginPageElements";
import { RegisterPageElements } from "../PageObjects/RegisterPageElements";
import { AccountPage } from "./AccountPage";
import { AccountPageElements } from "../PageObjects/AccountPageElements";

export default class ManagePage {
    constructor(private readonly page: Page) { }

    // private caches (undefined until first access)
    private _login?: LoginPage;
    private _register?: RegisterPage;
    private _loginPageElements?: LoginPageElements;
    private _registerPageElements?: RegisterPageElements;
    private _accountPage?: AccountPage;
    private _accountPageElements?: AccountPageElements;

    // Lazy getter for Login page
    get loginPage(): LoginPage {
        if (!this._login) {
            this._login = new LoginPage(this.page);
        }
        return this._login;
    }

    // Lazy getter for Register page
    get registerPage(): RegisterPage {
        if (!this._register) {
            this._register = new RegisterPage(this.page);
        }
        return this._register;
    }

    // Lazy getter for LoginPageElements
    get loginPageElements(): LoginPageElements {
        if (!this._loginPageElements) {
            this._loginPageElements = new LoginPageElements(this.page);
        }
        return this._loginPageElements;
    }

   // Lazy getter for AccountPage page
    get accountPage(): AccountPage {
        if (!this._accountPage) {
            this._accountPage = new AccountPage(this.page);
        }
        return this._accountPage;
    }

    // Lazy getter for AccountPageElements page
    get accountPageElements(): AccountPageElements {
        if (!this._accountPageElements) {
            this._accountPageElements = new AccountPageElements(this.page);
        }
        return this._accountPageElements;
    }

    

}