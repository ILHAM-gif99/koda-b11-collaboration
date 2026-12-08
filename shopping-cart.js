let shoppingCart = [{
    name : "Menu_1",
    price : 0,
    quantitiy : 0
}]

function displayCart() {
    console.log(" =================  Your Cart  ================= ")
    for (let x = 0; x < shoppingCart.length; x++) {
        console.log(
            shoppingCart[x].name + " .................... " +
            shoppingCart[x].quantitiy + "x" + shoppingCart[x].price.toLocaleString("id-ID")
        )
    }
}