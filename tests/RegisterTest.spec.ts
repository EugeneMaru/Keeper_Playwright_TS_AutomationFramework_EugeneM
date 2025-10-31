import { LoginPage } from "../Pages/LoginPage";
import { RegisterPage } from "../Pages/RegisterPage";
import { LoginPageElements } from "../PageObjects/LoginPageElements";
import { RegisterPageElements } from "../PageObjects/RegisterPageElements";
import { test, expect, type Page } from '@playwright/test';
import ManagePage from "../Pages/ManagePage";


test.describe('Registration positive flow', () => {
    let mp: ManagePage;

    // Creating new ManagePage before each test
    test.beforeEach(({page}) => {
        mp = new ManagePage(page);
    });

    test('Register new valid user', async () => {
        // Openning register page
        await mp.registerPage.openRegisterPage(); 
        // Enter all requiered information
        await mp.registerPage.enterRegistrationInfo('Steven', 'Rock', '337 NE 168th Str', 'Miami', 'Florida', '33786', '6785948378', '6679900', 'Test7767I', 'Test7767I', 'Test7767I');
        // Verifying acoount has been created successfully
        await mp.registerPage.isAccountCreated();
        // Logging out
        await mp.registerPage.loggingOut();
    });


  });