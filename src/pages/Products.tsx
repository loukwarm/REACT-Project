
import "../css/ProductPage.css"

import { useParams } from "react-router";
import data from "../static data/data.json"

export function Product() {
    const { id } = useParams();

    const array = Object.entries(data.products).find((item) => Number(item[0]) === Number(id));
    const product = array?.[1];
    return (
        <>
            <h1>PRODUCT PAGE</h1>
            <div id="product">
                <div>
                    <img src={product?.icon} />
                </div>
                <div>
                    <h1>{product?.name}</h1>
                    <h2>{product?.price}</h2>
                    <button>Add to cart</button>
                    <p>{product?.info}</p>
                </div>
            </div>
        </>
    );
}

import { RenderProducts } from "../components/product_list";
export function ProductList() {
    return(
        <>
        <RenderProducts />
        </>
    );
}