Feature: Login en la tienda

@login
Scenario: Login exitoso con credenciales válidas
    Given Estoy en la pagina de login e ingreso "cnueva" y "Tienda123!"
    Then hago click en iniciar sesion