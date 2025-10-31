import { LoginPage } from "../Pages/LoginPage";
import { RegisterPage } from "../Pages/RegisterPage";
import { LoginPageElements } from "../PageObjects/LoginPageElements";
import { RegisterPageElements } from "../PageObjects/RegisterPageElements";
import { test, expect, type Page } from '@playwright/test';
import ManagePage from "../Pages/ManagePage";
import { BasePage } from "../Pages/BasePage";
import { AccountPageElements } from "../PageObjects/AccountPageElements";
import { AccountPage } from "../Pages/AccountPage";

test.describe('Log in negative flow', () => {
    let mp: ManagePage;

    // Creating new ManagePage before each test
    test.beforeEach(({page}) => {
        mp = new ManagePage(page);
    });

    test('Log in negative flow', async () => {
        // Openning log in page
        await mp.loginPage.openLoginPage();
        // Enter invalid login and password and logging in
        await mp.loginPage.userLogin('Test77', 'Test7I')
        await mp.loginPage.isFailedLogginMessagePresent();
    });
  });