import axios from "axios";
import {  createContext } from "react";
import { useState } from "react";

const ProductContext = createContext()


export const ProductProvider = ({children}) =>{

    const[products,setProducts] = useState([])

    const fetchProducts = async () =>{
        const response = await axios.get('https://fakestoreapi.com/products')
        console.log(response.data)
        setProducts(response.data)
    }

    return <ProductContext.Provider  value={{fetchProducts,products}}>
        {children}
    </ProductContext.Provider>
}
export default ProductContext
