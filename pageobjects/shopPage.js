class ShopPage{
    agregarCarrito(productId) { return $(`android=new UiSelector().description("Agregar").instance(${productId})`)}
    get irACarrito() { return $('android=new UiSelector().description("Abrir el carrito de compras")')}   
}

export default new ShopPage()