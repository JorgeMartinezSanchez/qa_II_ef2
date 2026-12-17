import { Given, When, Then } from '@wdio/cucumber-framework'
import RegisterPage from '../../pageobjects/registerPage.js'

Given('Entro a la pagina de registrarme para ingresar las siguentes credenciales', async () => {
    await RegisterPage.nuevaCuentaBoton.click()
})

When('nombre completo: {string}', async(nombre) => {
    await RegisterPage.nombreCompletoInput.setValue(nombre)
})

When('correo: {string}', async(email) => {
    await RegisterPage.correoInput.setValue(email)
})

When('alias: {string}', async(username) => {
    await RegisterPage.aliasInput.setValue(username)
})

When('contraseña: {string}', async(password) => {
    await RegisterPage.setContrasena(password)
})

When('tipo de cliente: {string}', async(cliente) => {
    await RegisterPage.seleccionarTipoCLiente(cliente)
})

Then('marco terminos y condiciones y le doy a crear cuenta', async() => {
    await RegisterPage.aceptarTermCondiciones.click()
    await RegisterPage.crearCuentaBoton.click()
    await driver.takeScreenshot();
    await driver.pause(2000);
})
