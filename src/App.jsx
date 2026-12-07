import React, { useContext } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Products from './pages/Products'
import Cart from './pages/Cart'
import Login from './pages/Login'
import Register from './pages/Register'
import { Routes,Route } from 'react-router-dom'
import ProtectedRoutes from './components/ProtectedRoutes'
import { useEffect } from 'react'
import AuthContext from './contexts/AuthContext'
import ProductDetails from './pages/ProductDetails'
import Checkout from './pages/Checkout'
import OrderSuccess from './pages/OrderSuccess'
import Footer from './components/Footer'

const App = () => {
  const {currentUser,users} = useContext(AuthContext)

  useEffect (()  =>{
    localStorage.setItem('currentUser',JSON.stringify(currentUser))
  },[currentUser])

  useEffect(() => {
    localStorage.setItem('users',JSON.stringify(users))
  },[users])
  return (
    <div>

      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/products' element={<Products/>}/>
        <Route path='/cart' element={ <ProtectedRoutes> 
          <Cart/>
          </ProtectedRoutes>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/details/:id' element={<ProductDetails/>}/>
        <Route path='/checkout/:id' element= {<Checkout/>}/>
        <Route path="/checkout" element={<Checkout />} />
        <Route path='/order' element={<OrderSuccess/>}/>
      </Routes>
      <Footer/>
      
    </div>
  )
}

export default App
