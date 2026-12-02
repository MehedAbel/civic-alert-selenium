const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');

const SELECTORS = {
    emailInput: By.id('email'),
    passwordInput: By.id('password'),
    submitButton: By.css('button[type="submit"]'),
    leafletContainer: By.className('leaflet-container'),
    formErrorMessage: By.id('loginErrorMessage')
};

(async () => {
    let driver;
    try {
        console.log("Opening login page...");
        driver = await new Builder().forBrowser('chrome').build();
        await driver.get('http://localhost:5173/login');
        
        console.log("Entering credentials...");
        await driver.findElement(SELECTORS.emailInput).sendKeys("nom@nom.com");
        await driver.findElement(SELECTORS.passwordInput).sendKeys("123456n");
        await driver.findElement(SELECTORS.submitButton).click();
        
        console.log("Waiting for login...");

        const outcome = await driver.wait(async () => {
            const maps = await driver.findElements(SELECTORS.leafletContainer);
            if (maps.length > 0) return 'success';
            
            const errorText = (await driver.findElement(SELECTORS.formErrorMessage).getText()).trim();
            return errorText || false;
        }, 10000, 'Neither the map nor an error message appeared within 10 seconds');

        if (outcome !== 'success') {
            throw new Error(`${outcome}`);
        }

        console.log("Login successful");
  } catch (e) {
        console.error(e.message);
  } finally {
        await driver.quit();
  }
})();