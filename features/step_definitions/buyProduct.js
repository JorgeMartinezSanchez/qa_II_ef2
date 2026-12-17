import { When, Then } from '@wdio/cucumber-framework'
import ShopPage from '../../pageobjects/shopPage.js'
import ProductPage from '../../pageobjects/productPage.js'
import PhoneSystemPage from '../../pageobjects/phoneSystemPage.js'

When('doy click al producto con instancia {int}', async(instanciaProducto) => {
    await ShopPage.agregarCarrito(instanciaProducto).click()
})

When('voy al carrito', async() => {
    await ShopPage.irACarrito.click()
    await ProductPage.aumentarProducto.click()
})

When('continuo con el pedido', async() => {
    await ProductPage.continuarConLaCompra.click()
})

When('pongo mi direccion como {string}', async(direccion) => {
    await ProductPage.direccionInput.setValue(direccion)
})

When('eligo una zona y escojo {string}', async(zona) => {
    await ProductPage.seleccionDeZona.click()
    await ProductPage.zonaSeleccionada(zona).click()
})

When('selecciono fecha y establezco {int} días de entrega', async(dias) => {
    await ProductPage.setFecha(dias)
})

When('selecciono la franja horaria de la mañana', async() => {
    await ProductPage.franjaHorariaManana.click()
})

Then('confirmo el pedido', async() => {
    await PhoneSystemPage.swipeUp()
    await ProductPage.confirmarPedido.click()
})