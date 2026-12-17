class RegisterPage {
    get nuevaCuentaBoton() { return $('~Regístrese') }

    get nombreCompletoInput() { return $('android=new UiSelector().className("android.widget.EditText").instance(0)') }

    get correoInput() { return $('android=new UiSelector().text("nombre@correo.test")') }

    get aliasInput() { return $('~Identificador que usará en el hotel') }

    get contrasenaInput() { return $('android=new UiSelector().resourceId("alta-clave-nueva")')}

    get repContrasenaInput() { return $('android=new UiSelector().resourceId("casilla-clave-confirmacion")') }

    get elegirTipoUsuarioBoton() { return $('~Seleccione…, ▾') }
    tipoOpcion(opcion) { return $(`~${opcion}`) }

    get aceptarTermCondiciones() { return $('android=new UiSelector().className("android.view.ViewGroup").instance(10)') }

    get crearCuentaBoton() { return $('~Guardar mi cuenta nueva') }

    async seleccionarTipoCLiente(clienteTipo){
        await this.elegirTipoUsuarioBoton.click()
        await this.tipoOpcion(clienteTipo).click()
    }

    async setContrasena(psswd){
        await this.contrasenaInput.setValue(psswd)
        await this.repContrasenaInput.setValue(psswd)
    }
}

export default new RegisterPage()
