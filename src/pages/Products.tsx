
import "../css/ProductPage.css"

import { useParams } from "react-router";
import { Link } from "react-router";
import { getProduct, getSeller } from "../components/data";

import { Navigate } from "react-router";
import { add_item } from "../components/cart";

// This page and the page for the sellers could probably be in the same script. They use very similar code.
// I however did not think of this, and do not wish to test the fates by merging them.


export function Product() {
    const { id } = useParams();

    const array = getProduct(Number(id));
    const product = array?.[1];
    if (!array) {
    return <Navigate to="/products" replace />;
    }
    const seller = getSeller(Number(product?.seller))?.[1]

    return (
        <>
            <h1>PRODUCT PAGE</h1>
            <div id="product">
                <div>
                     <img src={product?.icon} />
                </div>
                <div>
                    <h1>{product?.name}</h1>
                    <Link to={"/sellers/" + product?.seller}>{seller?.name}</Link>
                    <h2>{product?.price}</h2>
                    <button onClick={() => add_item(Number(id))}>Add to cart</button>
                    <p>{product?.info}</p>
                </div>
            </div>
        </>
    );
}

import { RenderProducts } from "../components/Lists";
export function ProductList() {
    return(
        <>
        <RenderProducts />
        </>
    );
}