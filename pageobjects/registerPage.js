class RegisterPage {
    get nuevaCuentaBoton() { return $('~Crear una cuenta') }

    get nombreCompletoInput() { return $('android=new UiSelector().className("android.widget.EditText").instance(0)') }

    get correoInput() { return $('android=new UiSelector().className("android.widget.EditText").instance(1)') }

    get aliasInput() { return $('~Elija un alias para ingresar') }

    get contrasenaInput() { return $('android=new UiSelector().resourceId("registro-clave")')}

    get repContrasenaInput() { return $('android=new UiSelector().className("android.widget.EditText").instance(4)') }

    get elegirTipoClienteBoton() { return $('~Abrir lista de tipos de cliente') }
    tipoOpcion(opcion) { return $(`~${opcion}`) }

    get aceptarTermCondiciones() { return $('~Acepto las condiciones de uso') }

    get crearCuentaBoton() { return $('~Guardar el nuevo cliente') }

    async seleccionarTipoCLiente(clienteTipo){
        await this.elegirTipoClienteBoton.click()
        await this.tipoOpcion(clienteTipo).click()
    }

    async setContrasena(psswd){
        await this.contrasenaInput.setValue(psswd)
        await this.repContrasenaInput.setValue(psswd)
    }
}

export default new RegisterPage()
