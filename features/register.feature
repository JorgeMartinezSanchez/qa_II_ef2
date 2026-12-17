Feature: Registrar en la tienda

@registrar
Scenario: Login exitoso con credenciales válidas
    Given Entro a la pagina de registrarme para ingresar las siguentes credenciales
    When nombre completo: "Josue Balbontin"
    And correo: "josuemamaguevo2000@example.com"
    And alias: "jbalbontin"
    And contraseña: "JosueGenial67!"
    And tipo de cliente: "Cliente"
    Then marco terminos y condiciones y le doy a crear cuenta