
import { RenderSellers } from "../components/Lists"

import { useParams } from "react-router-dom";

export function Seller() {
    const { id } = useParams();
    return (
        <>
        
        </>
    );
}

export function SellerList() {
    return(
        <RenderSellers />
    );
}