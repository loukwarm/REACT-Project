
import data from "../static data/data.json"

export {getProduct, getProductsInCategory}
export { getSellers }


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

function getSellers() {
    return Object.entries(data.sellers)
}