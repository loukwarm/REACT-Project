
import '../css/List.css'

import data from "../static data/data.json"
import { Link } from "react-router";
import { add_item } from './cart';

// this is the rendering list.
// I originally intended for the project to have sorting by category and a similar product list on product pages. as of now they don't exist.


export function RenderProducts() {
    return (
    <>
    <div id="products">
        {Object.entries(data.products).map(([id, product]) => (
            <div className="product">
                <Link to={"/products/" + id}>
                    <img src={product.icon} />
                    <h3>{product.name}</h3>
                </Link>
                <h3>{product.price}</h3>
                <button onClick={() => addProduct(Number(id))}>Add to cart</button>
            </div>
        ))}
    </div>
    </>
    );
}

export function RenderSpecificProducts( products: object) {
    return (
    <>
    <div id="products">
        {Object.entries(products).map(([id, product]) => (
            <div className="product">
                <Link to={"/products/" + id}>
                    <img src={product.icon} />
                    <h3>{product.name}</h3>
                </Link>
                <h3>{product.price}</h3>
                <button onClick={() => addProduct(Number(id))}>Add to cart</button>
            </div>
        ))}
    </div>
    </>
    );
}

export function RenderSellers() {
    return (
    <>
    <div id="sellers">
        {Object.entries(data.sellers).map(([id, seller]) => (
            <div className="seller">
                <Link to={"/sellers/" + id}>
                    <img src={seller.icon} />
                    <h2>{seller.name}</h2>
                </Link>
                <h3>{seller.date}</h3>
            </div>
        ))}
    </div>
    </>
    );
}

function addProduct(id: number) {
    add_item(id)
}