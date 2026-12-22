import "../css/Cart.css"

import { get_cart } from "../components/cart";
import { getProduct } from "../components/data";

import { add_item, remove_item } from "../components/cart";

export function Cart() {
    return(
        <div id="cartPage">
            <div>
                <RenderCart />
            </div>
            <div>
                <button>Checkout</button>
            </div>
        </div>
    );
}

import { Link } from "react-router-dom";
import { useState } from "react";

// SEED THING TAKEN FROM STACKOVERFLOW: https://stackoverflow.com/a/72359516

function RenderCart() {
    // i wanted the state to just work but i was not as lucky, so now i use this seed thing that refreshes the cart when i need it to.
    const [cart, setCart] = useState(get_cart())
    const [seed, setSeed] = useState(1);
    const reset = () => {
        setSeed(Math.random());
    }

    return (
        <>
            {Object.entries(cart).map(([id, count]) => {
                const array = getProduct(Number(id))
                const product = array?.[1]
                return(
                    <div className="cartProduct">
                        <Link to={"/products/" + id}>
                            <img src={product?.icon} />
                            <h2>{product?.name}</h2>
                        </Link>
                        <div className="countButton">
                            <button onClick={() => {
                                setCart(remove_item(Number(id)))
                                reset()
                            }}>-</button>
                            <h3>{Number(count)}</h3>
                            <button onClick={() => {
                                setCart(add_item(Number(id)))
                                reset()
                            }}>+</button>
                        </div>
                    </div>
                )
            })}
        </>
    );
}