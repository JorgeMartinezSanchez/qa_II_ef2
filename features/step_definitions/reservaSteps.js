import { Given, When, Then } from '@wdio/cucumber-framework'
import HabitacionPage from '../../pageobjects/habitacionPage.js'
import HotelPage from '../../pageobjects/hotelPage.js'

When('Reservo el hotel {string}', async(habId) => {
    await HotelPage.seleccionarHabitacion(habId).click()
})

When('Elijo {int} noches de reserva', async(days) => {
    await HabitacionPage.setCheckinCheckout(days)
})

When('Completo el resto del formulario', async() => {
    await HabitacionPage.estadiaHuespedes()
    await HabitacionPage.estadiaLlegada()
    await HabitacionPage.aceptarTermsYCondiciones.click()
})

Then('Confirmo la reserva', async() => {
    await browser.takeScreenshot()
    await HabitacionPage.confirmarEstadia.click()
})