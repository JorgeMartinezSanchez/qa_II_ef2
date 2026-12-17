import { Given, When, Then } from '@wdio/cucumber-framework'
import LoginPage from '../../pageobjects/loginPage.js'

Given('Estoy en la pagina de login e ingreso {string} y {string}', async (username, password) => {
    await LoginPage.Login(username, password)
    await browser.takeScreenshot();
})

Then('hago click en iniciar sesion', async () => {
    await LoginPage.ClickOnLogin()
    await driver.pause(3000);
    await browser.takeScreenshot();
})