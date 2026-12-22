
import data from "../static data/data.json"

export { getProduct, getProductsInCategory, getProductsBySeller }
export { getSeller, getSellers }

// This is where data grabbing happens.
// I'm using static data right now because i don't want to set up a database or find an API.


function getProduct(id: number) {
    const array = Object.entries(data.products).find((item) => Number(item[0]) === Number(id));
    const product = array?.[1]; 
    if (product){
        return array
    }
    console.error("couldn't find product with ID: " + id)
}


function getProductsInCategory(category: String) {
    return Object.entries(data.products).filter((item) => item[1].category.toLowerCase === category.toLowerCase);
}


function getProductsBySeller(seller: number) {
    return Object.entries(data.products).filter((item) => Number(item[1].seller) === seller);
}


function getSeller(id: number) {
    const array = Object.entries(data.sellers).find((item) => Number(item[0]) === Number(id));
    const seller = array?.[1]; 
    if (seller){
        return array
    }
    console.error("couldn't find selller with ID: " + id)
}


function getSellers() {
    return Object.entries(data.sellers)
}