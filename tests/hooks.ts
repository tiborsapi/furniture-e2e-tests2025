import { Before, After, BeforeAll, AfterAll } from '@cucumber/cucumber';
import { chromium, Browser } from '@playwright/test';

let browser: Browser;

// Launch the browser once before all tests
BeforeAll(async function () {
  browser = await chromium.launch({ 
    headless: false,
    slowMo: 1000
  });
});

// Create a new browser page/tab before each scenario
Before(async function () {
  this.page = await browser.newPage();
});

// Close the page after each scenario
After(async function () {
  if (this.page) {
    await this.page.close();
  }
});

// Close the browser after all tests are done
AfterAll(async function () {
  if (browser) {
    await browser.close();
  }
});