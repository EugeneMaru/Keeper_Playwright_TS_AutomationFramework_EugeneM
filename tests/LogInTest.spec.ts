import { LoginPage } from "../Pages/LoginPage";
import { RegisterPage } from "../Pages/RegisterPage";
import { LoginPageElements } from "../PageObjects/LoginPageElements";
import { RegisterPageElements } from "../PageObjects/RegisterPageElements";
import { test, expect, type Page } from '@playwright/test';
import ManagePage from "../Pages/ManagePage";
import { BasePage } from "../Pages/BasePage";
import { AccountPageElements } from "../PageObjects/AccountPageElements";
import { AccountPage } from "../Pages/AccountPage";

test.describe('Log in positive flow', () => {
    let mp: ManagePage;

    // Creating new ManagePage before each test
    test.beforeEach(({page}) => {
        mp = new ManagePage(page);
    });

    test('Log in positive flow', async () => {
        // Openning log in page
        await mp.loginPage.openLoginPage();
        // Enter login and password and logging in
        await mp.loginPage.userLogin('Test7767I', 'Test7767I')
        await mp.accountPage.isLoggedIn();
    });


  });