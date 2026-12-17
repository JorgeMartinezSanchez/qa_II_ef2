Feature: Registrar en el hotel

@registrar
Scenario: Login exitoso con credenciales válidas
    Given Entro a la pagina de registrarme para ingresar las siguentes credenciales
    When nombre completo: "Josue Balbontin"
    And correo: "josuebalbontin@correo.test"
    And alias: "jbalbontin"
    And contraseña: "JosueGenial67!"
    And tipo de cliente: "Huésped"
    Then marco terminos y condiciones y le doy a crear cuenta