
import React, { useContext } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import ProductContext from '../contexts/ProductContext'
import ThemeContext from '../contexts/ThemeContext'

const ProductDetails = () => {

  const { id } = useParams()
  const navigate = useNavigate()

  const { products } = useContext(ProductContext)
  const { darkmode } = useContext(ThemeContext)

  const product = products.find((item) => item.id === Number(id))

  if (!product) {
    return <h2 className="text-center mt-10">Product not found!</h2>
  }

  return (
    <div className={`min-h-screen p-8 ${
      darkmode ? 'bg-gray-900 text-white' : 'bg-gray-100 text-blue-950'
    }`}>

      <button
        onClick={() => navigate(-1)}
        className="bg-amber-600 text-white px-4 py-2 rounded-lg mb-6"
      >
        Back
      </button>

      <div className={`max-w-4xl mx-auto  rounded-xl shadow-lg p-6 grid grid-cols-1 md:grid-cols-2 gap-8
      ${
          darkmode
          ? 'bg-gray-700 ' 
          : 'text-gray-500'
        }`}>

        <img
          src={product.image}
          alt={product.title}
          className="h-80 w-full object-contain"
        />

        <div>
          <p className={` ${
          darkmode
          ? 'text-gray-300 ' 
          : 'text-gray-600'
        }`}>{product.category}</p>

          <h1 className="text-2xl font-bold mt-3">
            {product.title}
          </h1>

          <p className="text-amber-600 text-2xl font-bold mt-4">
            ${product.price}
          </p>

          <p className="mt-3">
            ⭐ {product.rating?.rate} ({product.rating?.count} reviews)
          </p>

          <p className={`mt-4 
          ${
          darkmode
          ? 'text-gray-300 ' 
          : 'text-gray-600'
        }`}>
            {product.description}
          </p>

        </div>
      </div>
    </div>
  )
}

export default ProductDetails
