/*
    clickUntilFound se encarga de clickar algun boton espefico si no se encuentra un elemento en especifico
    y no parará hasta encontrarlo

*/

export async function clickUntilFound(target, trigger, { maxAttempts = 10, wait = 500 } = {}) {
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
        if (await target().isDisplayed()) return target()

        await trigger().click()
        await browser.pause(wait) // da tiempo a que la página se actualice
    }
    throw new Error(`Elemento no encontrado después de ${maxAttempts} clics`)
}
