const { Before, After } = require("@cucumber/cucumber");
const { chromium } = require("playwright");

let browser;

Before(async function () {
    browser = await chromium.launch();
    const context = await browser.newContext();
    this.page = await context.newPage();
});

After(async function () {
    if (this.page) {
        await this.page.close();
    }
    if (browser) {
        await browser.close();
    }
});
