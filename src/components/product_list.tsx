
import '../css/ProductList.css'

import data from "../static data/data.json"
import { Link } from "react-router";


export function RenderProducts() {
    return (
    <>
    <div id="products">
        {Object.entries(data.products).map(([id, product]) => (
            <div className="product">
                <Link to={"/products/" + id}>
                    <img src={product.icon} />
                    <h2>{product.name}</h2>
                </Link>
                <h3>{product.seller}</h3>
                <button onClick={addProduct(id)}>Add to cart</button>
            </div>
        ))}
    </div>
    </>
    );
}

function addProduct(id: number) {

}