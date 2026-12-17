Feature: Login en la tienda

@buyProduct
Scenario: Comprar producto
    Given Estoy en la pagina de login e ingreso "cnueva" y "Tienda123!"
    When hago click en iniciar sesion
    And doy click al producto con instancia 0
    And voy al carrito
    And continuo con el pedido
    And pongo mi direccion como "Avenida Siempre Viva tres pasos al frente 67"
    And eligo una zona y escojo "Villa Aurora"
    And selecciono fecha y establezco 9 días de entrega
    And selecciono la franja horaria de la mañana
    Then confirmo el pedido