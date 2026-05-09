// import { Given, When, Then } from "@cucumber/cucumber";
// import LoginPage from "../../pages/login.page.js";
// import { assert } from "assert";

const { Given, When, Then } = require("@cucumber/cucumber");
const { LoginPage } = require("../../pages/login.page.js");
const assert = require("assert");
let loginPage;

Given('the user is on the login page', async function () {
    loginPage = new LoginPage(this.page);
    await loginPage.navigate();
});
When('the user enters valid credentials', async function () {
    await loginPage.login("Admin", "admin123");
});
When('clicks the login button', async function () {
    await loginPage.clickLoginButton();
});
Then('the user should be redirected to the dashboard', async function () {
    await this.page.waitForURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");
    const url = await this.page.url();
    assert.strictEqual(url, "https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");
});
When('the user enters invalid credentials', async function () {
    await loginPage.login("invalidUser", "invalidPass");
});
Then('an error message should be displayed indicating invalid login', async function () {
    const errorMessage = await this.page.locator(".oxd-alert-content-text").textContent();
    assert.strictEqual(errorMessage.trim(), "Invalid credentials");
});
When('the user enters {string} and {string}', async function (username, password) {
    await loginPage.login(username, password);
   // return 'pending';
});
When('the user clicks on the {string} link', async function (string) {
    await loginPage.clickForgotPasswordLink();
});

Then('the user should be redirected to the password recovery page', async function () {
    await this.page.waitForURL("https://opensource-demo.orangehrmlive.com/web/index.php/auth/requestPasswordResetCode");
    const url = await this.page.url();
    assert.strictEqual(url, "https://opensource-demo.orangehrmlive.com/web/index.php/auth/requestPasswordResetCode");
});