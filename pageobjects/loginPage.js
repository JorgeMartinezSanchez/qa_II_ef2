class LoginPage {
    get emailUsermaneInput() { return $('android=new UiSelector().description("Usuario para ingresar")')}
    get passwordInput() { return $('android=new UiSelector().className("android.widget.EditText").instance(1)')}
    get ingresarBtn() { return $('~Ingresar')}
    
    async Login(emailUsername, password){
        await this.emailUsermaneInput.setValue(emailUsername)
        await this.passwordInput.setValue(password)
    }

    async ClickOnLogin(){
        await this.ingresarBtn.click()
    }
}

export default new LoginPage()