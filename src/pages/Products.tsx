
import "../css/ProductPage.css"

import { useParams } from "react-router";
import { Link } from "react-router";
import { getProduct } from "../components/data";

import { Navigate } from "react-router";

export function Product() {
    const { id } = useParams();

    const array = getProduct(Number(id));
    const product = array?.[1];
    if (!array) {
    return <Navigate to="/products" replace />;
    }

    return (
        <>
            <h1>PRODUCT PAGE</h1>
            <div id="product">
                <div>
                     <img src={product?.icon} />
                </div>
                <div>
                    <h1>{product?.name}</h1>
                    <Link to={"/sellers/" + product?.seller}>SELLER NAME</Link>
                    <h2>{product?.price}</h2>
                    <button>Add to cart</button>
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