import './css/App.css'

import { Routes, Route } from "react-router-dom";
import { Outlet } from "react-router";
import { NavLink } from 'react-router';

// Pages
import { Home } from './pages/Home';
import { Cart } from './pages/Cart';
import { Product, ProductList } from './pages/Products';
import { SellerList, Seller } from "./pages/Sellers"


function App() {
  // Routes are cool and all, but i've never been a fan of dumping all the availible directories in one place.
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="cart" element={<Cart />} />
        <Route path="/products" element={<ProductList />}/>
        <Route path="/products/:id" element={<Product />} />
        <Route path="/sellers" element={<SellerList />}/>
        <Route path="/sellers/:id" element={<Seller />} />
      </Route>
    </Routes>
  )
}

// this layout is really messy
function Layout() {
return (
<>
<nav>
  <div>
    <NavLink to="/" end>Shopping Website</NavLink>
  </div>
  <div>
    <NavLink to="/products" end>Products</NavLink>
    <NavLink to="/sellers" end>Sellers</NavLink>
  </div>
  <div>
    <NavLink to="/cart" end>Cart</NavLink>
  </div>
</nav>
<div id="content">
  <Outlet />
</div>
<footer>
  <h2>this is a footer</h2>
</footer>
</>
 );
}


export default App
