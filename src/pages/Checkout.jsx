import React, { useContext } from 'react'
import CartContext from '../contexts/CartContext'
import { useNavigate, useParams } from 'react-router-dom'
import ThemeContext from "../contexts/ThemeContext";

const Checkout = () => {

  const { cartitems, setcartitems } = useContext(CartContext)
  const navigate = useNavigate()
  const { id } = useParams()
    const { darkmode } = useContext(ThemeContext)


 
  const purchasedItems = id
    ? cartitems.filter((item) => item.id === Number(id))
    : cartitems

  const total = purchasedItems.reduce(
    (sum, item) => sum + item.price * item.qty, 0
  )

  const handleOrder = (e) => {
    e.preventDefault()

    alert("Order Placed Successfully!")

   
    const purchased = purchasedItems.map((item) => item.id)

    setcartitems((prev) =>
      prev.filter((item) => !purchased.includes(item.id))
    )

    navigate('/order')
  }

  return (
    <div className={`min-h-screen  p-6
      ${
        darkmode
          ? "bg-gray-900 text-white"
          : "bg-gray-100 text-blue-950"
      }`}>

      <div className={`max-w-lg mx-auto  p-6 rounded-xl shadow-lg
      ${
      darkmode ? "bg-gray-800 text-amber-50" : "bg-white"
                  }`}>

        <h1 className={`text-2xl font-bold text-center mb-6
          ${
            darkmode
            ? 'text-amber-50'
            :'text-blue-950'
          }`}>
          Checkout
        </h1>

        <form onSubmit={handleOrder}>

          <h2 className="font-bold text-lg mb-3">
            Customer Details
          </h2>

          <input type="text" placeholder="Full Name"
            className="w-full border p-3 rounded-lg mb-3 placeholder-zinc-500" required />

          <input type="email" placeholder="Email"
            className="w-full border p-3 rounded-lg mb-3 placeholder-zinc-500" required />

          <input type="text" placeholder="Address"
            className="w-full border p-3 rounded-lg mb-3 placeholder-zinc-500" required />

          <input type="tel" placeholder="Phone Number"
            className="w-full border p-3 rounded-lg mb-5 placeholder-zinc-500" required />

          <h2 className="font-bold text-lg mb-3">
            Order Summary
          </h2>

          {purchasedItems.map((item) => (
            <div key={item.id} className="flex justify-between mb-2 text-sm">
              <p>{item.title} x {item.qty}</p>
              <p>${(item.price * item.qty).toFixed(2)}</p>
            </div>
          ))}

          <hr className="my-4" />

          <div className="flex justify-between font-bold text-xl">
            <p>Total</p>
            <p>${total.toFixed(2)}</p>
          </div>

          <button
            type="submit"
            
            className="w-full bg-amber-600 hover:bg-amber-700
            disabled:bg-gray-400 text-white font-bold p-3
            rounded-lg mt-5"
          >
            Place Order
          </button>

        </form>

      </div>
    </div>
  )
}

export default Checkout