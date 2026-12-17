import { daysFromToday, formatDate } from "../utils/dateutils.js"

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
}

export default new ProductPage()