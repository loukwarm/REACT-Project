
import { RenderProducts } from "../components/Lists";

// React is cool. I like modularity. I think react has it's uses.
// I do not like React.


export function Home() {
return (
    <>
        <h1>Shopping Website</h1>
        <h2 style={{paddingLeft: 20 + 'px', color: 'gray', }}><em>Shopping Made Complicated</em></h2>

        <h2>Products</h2>
        <RenderProducts />
    </>
);
}