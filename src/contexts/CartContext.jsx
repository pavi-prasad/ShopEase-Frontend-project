import { createContext } from "react";
import { useState } from "react";
import { useEffect } from "react";
import toast from "react-hot-toast";
import { useContext } from "react";
import ProductContext from "./ProductContext";


const CartContext = createContext()


export const CartProvider = ({children}) =>{
    
    const [cartitems,setcartitems] = useState(JSON.parse(localStorage.getItem('cartitems')) || [])

        const {products} = useContext(ProductContext)

        useEffect(() => {
    localStorage.setItem("cartitems", JSON.stringify(cartitems));
    console.log(cartitems)
  }, [cartitems])


     const addtocart = (product) => {
    const existingproduct = cartitems.find(
      (item) => item.id === product.id
    );

    if (existingproduct) {
      setcartitems((prev) =>
        prev.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );

      toast.success("Quantity updated");
    } else {
      setcartitems((prev) => [
        ...prev,
        { ...product, qty: 1 },
      ]);
        console.log(cartitems)
      toast.success("Product added to cart")
      
    }
  }

     const removeitem = (product) => {
    const existingproduct = cartitems.find(
      (item) => item.id === product.id
    );

    if (!existingproduct) return;

    if (existingproduct.qty > 1) {
      setcartitems((prev) =>
        prev.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty - 1 }
            : item
        )
      );
    } else {
      setcartitems((prev) =>
        prev.filter((item) => item.id !== product.id)
      );

      toast.success("Product removed");
    }
  }

    return <CartContext.Provider value={{addtocart,cartitems,removeitem,setcartitems}}>
        {children}
    </CartContext.Provider>
}
export default CartContext