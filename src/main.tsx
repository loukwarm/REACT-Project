import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './css/index.css'
import App from './App.tsx'

import { BrowserRouter } from "react-router-dom";
import { ScrollToTop } from './components/scrollToTop';
import { init_cart } from './components/cart.tsx';

// I know the intention for components was to be using props.
// The problem is i haven't found a use for props that i couldn't just circumvent with normal javascript.
// I think that's kind of just my problem with react. It requires doing a whole NPM install, and does a lot of stuff i can just do with JS.

// Also, probably should have used JSX instead of TSX. i love typed languages, and the idea of typescript intregues me. But the nature of javascript just makes TSX really really annoying.
// I know there's a learning curve to TSX, but i think i'm gonna stick to plain old JS for my projects.

// I understand there is a testing requirement, but i dont know if there's anything to test.

// the cart init is really unnessisary right now iirc
init_cart()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <App />
    </BrowserRouter>
  </StrictMode>,
)