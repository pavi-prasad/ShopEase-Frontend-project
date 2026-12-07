
import React, { useContext } from "react";
import CartContext from "../contexts/CartContext";
import ThemeContext from "../contexts/ThemeContext";
import { FaMinus, FaPlus, FaShoppingBag } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Cart = () => {
  const { cartitems, addtocart, removeitem } =
    useContext(CartContext);

  const { darkmode } = useContext(ThemeContext)
  const navigate = useNavigate()

  
  const buyNow = (item) => {
  navigate(`/checkout/${item.id}`)

  };

  const total = cartitems.reduce(
    (sum, item) => sum + Number(item.price) * item.qty,
    0
  );

  return (
    <div
      className={`min-h-screen p-6 ${
        darkmode
          ? "bg-gray-900 text-white"
          : "bg-gray-100 text-blue-950"
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">
          Shopping <span className="text-amber-600">Cart</span>
        </h1>

        {cartitems.length === 0 ? (
          <div className="text-center py-16">
            <FaShoppingBag className="mx-auto text-5xl text-amber-600 mb-4" />
            <h2 className="text-2xl font-semibold">
              Your cart is empty
            </h2>
            <p className="mt-2 text-gray-500">
              Add some products to get started!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
           
            <div className="lg:col-span-2 space-y-4">
              {cartitems.map((item) => (
                <div
                  key={item.id}
                  className={`rounded-xl shadow-md p-5 flex flex-col sm:flex-row items-center gap-5 ${
                    darkmode ? "bg-gray-800" : "bg-white"
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-28 h-28 object-contain"
                  />

                  <div className="flex-1 text-center sm:text-left">
                    <p className="text-sm text-gray-500">
                      {item.category}
                    </p>

                    <h2 className="text-lg font-semibold mt-1">
                      {item.title}
                    </h2>

                    <p className="text-amber-600 font-bold mt-2">
                      ${Number(item.price).toFixed(2)}
                    </p>

                    <p className="text-sm mt-1">
                      Subtotal: $
                      {(Number(item.price) * item.qty).toFixed(2)}
                    </p>
                  </div>

                 
                  <div className="flex flex-col items-center gap-3">
                    <div className="flex items-center space-x-3 border border-gray-300 dark:border-gray-600 rounded-lg p-2">
                      <button
                        onClick={() => removeitem(item)}
                        className="p-1 text-gray-500 hover:text-amber-600"
                        aria-label="Decrease quantity"
                      >
                        <FaMinus size={14} />
                      </button>

                      <span className="font-bold text-lg min-w-6 text-center">
                        {item.qty}
                      </span>

                      <button
                        onClick={() => addtocart(item)}
                        className="p-1 text-gray-500 hover:text-amber-600"
                        aria-label="Increase quantity"
                      >
                        <FaPlus size={14} />
                      </button>
                    </div>

                 
                    <button
                      onClick={() => buyNow(item)}
                      className="flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-semibold px-5 py-2 rounded-lg transition w-full"
                    >
                      <FaShoppingBag size={14} />
                      Buy Now
                    </button>
                  </div>
                </div>
              ))}
            </div>

           
            <div
              className={`rounded-xl shadow-md p-6 h-fit ${
                darkmode ? "bg-gray-800" : "bg-white"
              }`}
            >
              <h2 className="text-xl font-bold mb-5">
                Order Summary
              </h2>

              <div className="flex justify-between mb-3">
                <span>Total items</span>
                <span>
                  {cartitems.reduce(
                    (sum, item) => sum + item.qty,
                    0
                  )}
                </span>
              </div>

              <div className="flex justify-between font-bold text-lg border-t border-gray-300 dark:border-gray-600 pt-4">
                <span>Total</span>
                <span className="text-amber-600">
                  ${total.toFixed(2)}
                </span>
              </div>

              <button
                onClick={() => {
                  toast.success("Proceeding to checkout!");
                   navigate('/checkout')
                }}
                className="w-full mt-6 bg-blue-950 hover:bg-blue-900 text-white font-semibold py-3 rounded-lg transition"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
