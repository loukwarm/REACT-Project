import './css/App.css'

import { Routes, Route } from "react-router-dom";
import { Outlet } from "react-router";
import { NavLink } from 'react-router';

import { Home } from './pages/home';
import { Cart } from './pages/Cart';

function App() {

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="cart" element={<Cart />} />
      </Route>
    </Routes>
  )
}

function Layout() {
return (
<>
<nav>
  <div>
    <NavLink to="/" end>Home</NavLink>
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
