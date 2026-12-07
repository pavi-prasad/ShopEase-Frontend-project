import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from './contexts/ThemeContext.jsx'
import { AuthProvider } from './contexts/AuthContext.jsx'
import { Toaster } from 'react-hot-toast'
import { ProductProvider } from './contexts/ProductContext.jsx'
import { CartProvider } from './contexts/CartContext.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Toaster/>
    <BrowserRouter>
    <ProductProvider>
    <AuthProvider>
      <CartProvider>
      <ThemeProvider>
      
      <App />
  
  
 </ThemeProvider>
  </CartProvider>
    </AuthProvider>
    </ProductProvider>
     </BrowserRouter> 
  </StrictMode>,
)
