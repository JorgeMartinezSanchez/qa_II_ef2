Feature: Login en el hotel

@login
Scenario: Login exitoso con credenciales válidas
    Given Estoy en la pagina de login e ingreso "lvargas" y "Huesped123!"
    Then hago click en iniciar sesion