
import { getSeller } from "../components/data";
import { RenderSellers, RenderSpecificProducts } from "../components/Lists"

import { useParams } from "react-router-dom";

export function Seller() {
    const { id } = useParams();
    const data = getSeller(Number(id));
    const seller = data?.[1];
    return (
        <>
            <h1>Seller PAGE</h1>
            <div id="seller">
                <div>
                     <img src={seller?.icon} />
                </div>
                <div>
                    <h1>{seller?.name}</h1>
                    <h3>{seller?.date}</h3>
                    <p>{seller?.bio}</p>
                </div>
            </div>
            <RenderSpecificProducts />
        </>
    );
}

export function SellerList() {
    return(
        <RenderSellers />
    );
}