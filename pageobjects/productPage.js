import { daysFromToday, formatDate } from "../utils/dateutils.js"
import PhoneSystemPage from "./phoneSystemPage.js"

class ProductPage {
    get direccionInput() { return $('android=new UiSelector().resourceId("despacho-direccion-input")')}
    get aumentarProducto() { return $(`~Aumentar Taza térmica Aurora`)}
    get continuarConLaCompra() { return $('~Ir a finalizar la compra')}
    get seleccionDeZona() { return $('~Seleccione una zona, ▾')}
    zonaSeleccionada(zona) { return $(`~${zona}`)}
    get seleccionarFecha() { return $('~Elegir fecha')}
    diaDeCalendario(fecha) { return $(`~Fecha ${fecha}: disponible`)}
    get franjaHorariaManana() { return $('android=new UiSelector().className("android.view.ViewGroup").instance(10)') }
    get confirmarPedido() { return $('~Confirmar pedido')}

    async setFecha(dias){
        await this.seleccionarFecha.click()
        const targetDate = daysFromToday(dias)
        
        await this.diaDeCalendario(formatDate(targetDate)).click()
    }

    async irAConfirmarPedido(maxIntentos = 8){
        for (let intento = 0; intento < maxIntentos; intento++) {
            const botones = await $$('~Confirmar pedido')
            if (botones.length > 0 && await botones[0].isDisplayed().catch(() => false)) {
                return
            }
            await PhoneSystemPage.swipeUp()
            await driver.pause(400)
        }

        throw new Error('No se encontró el botón "Confirmar pedido" después de hacer scroll')
    }
}

export default new ProductPage()