
import { RenderProducts } from "../components/Lists";

export function Home() {
return (
    <>
        <h1>Shopping Website</h1>
        <h2 style={{paddingLeft: 20 + 'px', color: 'gray', }}><em>Shopping Made Hard</em></h2>

        <h2>Products</h2>
        <RenderProducts />
    </>
);
}