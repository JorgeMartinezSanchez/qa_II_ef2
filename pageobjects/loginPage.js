class LoginPage {
    get emailUsermaneInput() { return $('android=new UiSelector().className("android.widget.EditText").instance(0)')}
    get passwordInput() { return $('android=new UiSelector().resourceId("casilla-clave-hotel")')}
    get ingresarBtn() { return $('~Iniciar mi sesión en recepción')}
    
    async Login(emailUsername, password){
        await this.emailUsermaneInput.setValue(emailUsername)
        await this.passwordInput.setValue(password)
    }

    async ClickOnLogin(){
        await this.ingresarBtn.click()
    }
}

export default new LoginPage()