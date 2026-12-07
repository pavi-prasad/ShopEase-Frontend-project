
import React from 'react';
import { useNavigate } from 'react-router-dom';
import ThemeContext from '../contexts/ThemeContext';
import { useContext } from 'react';
import { IoEye } from 'react-icons/io5';
import { FaCartPlus } from 'react-icons/fa';
import { MdShoppingBag } from 'react-icons/md';
import CartContext from '../contexts/CartContext';


const ProductCard = ({ product }) => {
    const {darkmode} = useContext(ThemeContext)
    const {addtocart} = useContext(CartContext)
    const navigate = useNavigate()
  return (
    <div className={` rounded-xl shadow-md p-4 hover:shadow-xl transition duration-300 border
    ${
          darkmode
          ? 'bg-gray-700  border-gray-700 ' 
          : 'text-gray-500 border-gray-200'
        }`}>

      
      
        <div className="h-48 relative flex items-center justify-center">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain"
        />
      
      <button
          onClick={() => navigate(`/details/${product.id}`)}
          title="View Details"
          aria-label="View Details"
          className="absolute top-2 right-2 bg-blue-950 text-white p-3 rounded-full shadow-md hover:bg-amber-600 transition duration-300"
        >
          <IoEye size={20} />
        </button>
        </div>

      <div className="mt-4">
        <p className="text-sm text-gray-500">
          {product.category}
        </p>

        <h2 className={`text-lg font-semibold text-blue-950 line-clamp-2 mt-1
           ${
                darkmode 
                ?'text-indigo-100'
                :'text-indigo-800'
              } `}>
          {product.title}
        </h2>

        <p className="text-amber-600 text-xl font-bold mt-2">
          ${product.price}
        </p>

        <p className="text-sm text-gray-400 mt-2">
          ⭐ {product.rating?.rate} ({product.rating?.count} reviews)
        </p>
        <div className="flex gap-2 mt-4 items-end">

          <button
           onClick={() => addtocart(product)}
            className="flex-1 flex items-center justify-center gap-2 bg-blue-950 text-white py-3 rounded-lg hover:bg-amber-600 transition duration-300"
          >
            <FaCartPlus size={18} />
            <span>Add to Cart</span>
          </button>

          <button onClick={() =>{
            navigate('/checkout')
          }}
            
            title="Buy Now"
            className="flex items-center justify-center gap-2 bg-amber-600 text-white px-4 py-3 rounded-lg hover:bg-blue-950 transition duration-300"
          >
            <MdShoppingBag size={20} />
            <span>Buy</span>
          </button>
              
        </div>
       
      </div>

    </div>
  );
};

export default ProductCard;
