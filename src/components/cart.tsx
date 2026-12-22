export { init_cart, add_item, remove_item, get_cart }

let cartData = JSON.parse(localStorage.getItem("cart") ?? "{}")


// I decided to put all the cart management here like you would with a normal javascript project.
// This however is a pitfall for a react project i have come to learn.

function init_cart() {
    if (!cartData) {
        cartData = {}
    }
    console.log(cartData)
}


function add_item(id: number) {
    if (cartData[id]) {
        cartData[id] += 1
    } else {
        cartData[id] = 1
    }
    set_cart(cartData)
    return cartData
}

function remove_item(id: number) {
    if (cartData[id] <= 1) {
        delete cartData[id]
    } else {
        cartData[id] -= 1
    }

    set_cart(cartData)
    return cartData
}


function set_cart(cart: Object = cartData) {
    localStorage.setItem("cart", JSON.stringify(cart));
    cartData = cart;
}

function get_cart() {
    return cartData
}