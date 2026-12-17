import { daysFromDate, daysFromToday, formatDate } from "../utils/dateutils.js"

class HotelPage{
    get seleccionarFechaYSalida() { return $('~Elegir llegada y salida')}
    calendarDay(fecha) { return $(`~Noche del ${fecha} (disponible)`) }
    get calendarioListo() { return $('~Listo') }
    get estadiaHuespedesSelect() { return $('android=new UiSelector().resourceId("estadia-nueva-personas")')}
    get estadiaHuespedesCerrar() { return $('~Cerrar la bandeja de opciones')}
    get estadiaLlegadaSelect() { return $('android=new UiSelector().resourceId("estadia-nueva-hora")')}
    get estadiaLlegadaHoraEstimada() { return $('~14:00 - 16:00')}
    get estadiaLlegadaCerrar() { return $('~Cerrar la bandeja de opciones')}
    get aceptarTermsYCondiciones() { return $('android=new UiSelector().className("android.view.ViewGroup").instance(27)')}
    get confirmarEstadia() { return $('~Enviar la solicitud de cuarto')}

    async setCheckinCheckout(days){
        await this.seleccionarFechaYSalida.click()
        const checkInDate = daysFromToday(1)
        const checkOutDate = daysFromDate(checkInDate, Number(days))

        await this.calendarDay(formatDate(checkInDate)).click()
        await this.calendarDay(formatDate(checkOutDate)).click()
    }

    async estadiaHuespedes(){
        await this.estadiaHuespedesSelect.click()
        await this.estadiaHuespedesCerrar.click()
    }

    async estadiaLlegada(){
        await this.estadiaLlegadaSelect.click()
        await this.estadiaLlegadaHoraEstimada.click()
    }
}

export default new HotelPage()