import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './css/index.css'
import App from './App.tsx'

import { BrowserRouter } from "react-router-dom";
import { ScrollToTop } from './components/scrollToTop';
import { init_cart } from './components/cart.tsx';


init_cart()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <App />
    </BrowserRouter>
  </StrictMode>,
)