import React from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from "react-router-dom"
import router from './router/Router.jsx'
import { AuthProvider } from "./context/authContext.jsx"
import { ProductProvider } from './context/productContext.jsx'
import { GoogleOAuthProvider } from "@react-oauth/google"
import { CartProvider } from './context/cartContext';
import { Helmet, HelmetProvider } from 'react-helmet-async'
import './index.css'

const GOOGLE_CLIENT_ID = "653836271066-mradk0fuatjaamb8716b3gq1k4a2lbga.apps.googleusercontent.com"

// CRITICAL: Stop browser from restoring scroll on back/forward
window.history.scrollRestoration = 'manual';

const container = document.getElementById('root');
const root = createRoot(container);

root.render(
  <React.StrictMode> 
    <HelmetProvider>
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <AuthProvider>
        <CartProvider>
          <ProductProvider>
            <RouterProvider router={router} />
          </ProductProvider>
        </CartProvider>
      </AuthProvider>
    </GoogleOAuthProvider>
    </HelmetProvider>
  </React.StrictMode>
)