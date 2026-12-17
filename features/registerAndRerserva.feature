Feature: Registrar y reservar en el hotel

@registrarYreservar
Scenario: Login exitoso con credenciales válidas
    Given Entro a la pagina de registrarme para ingresar las siguentes credenciales
    When nombre completo: "Josue Balbontin"
    And correo: "josuebalbontin@correo.test"
    And alias: "jbalbontin"
    And contraseña: "JosueGenial67!"
    And tipo de cliente: "Huésped"
    And marco terminos y condiciones y le doy a crear cuenta
    And Estoy en la pagina de login e ingreso "jbalbontin" y "JosueGenial67!"
    Then hago click en iniciar sesion
    And Reservo el hotel "H101"
    And Elijo 2 noches de reserva
    And Completo el resto del formulario
    Then Confirmo la reserva