Feature: Reservar habitacion en el hotel

@reserva
Scenario: Login exitoso con credenciales válidas
    Given Estoy en la pagina de login e ingreso "lvargas" y "Huesped123!"
    When hago click en iniciar sesion
    And Reservo el hotel "H101"
    And Elijo 6 noches de reserva
    And Completo el resto del formulario
    Then Confirmo la reserva