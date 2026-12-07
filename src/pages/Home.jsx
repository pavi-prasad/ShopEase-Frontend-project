import React, { useContext } from 'react'
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { FiArrowRight } from 'react-icons/fi';
import ThemeContext from '../contexts/ThemeContext';
import Loader from '../components/Loader';
import ProductCard from '../components/ProductCard';

const Home = () => {
      const{darkmode} = useContext(ThemeContext)
      const [featured, setFeatured] = useState([])
      const [loading, setLoading] = useState(true)

      useEffect(() => {
        fetch('https://fakestoreapi.com/products?limit=4')
          .then((res) => res.json())
          .then((data) => {
            setFeatured(data);
            setLoading(false);
          })
          .catch(() => setLoading(false));
      }, []);
 return (
    <div className={`space-y-16 pb-16 min-h-screen p-10
    ${
            darkmode
            ?'bg-gray-900'
            :'bg-indigo-50'

    }`}>
      <section className=" from-indigo-600 to-purple-600 text-white py-24 px-4 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <h1 className={`text-4xl  sm:text-6xl font-extrabold tracking-tight 
          ${
            darkmode
            ?'text-indigo-50'
            :'text-indigo-950'

          }`}>Discover Quality Products with <span className='text-indigo-600'>ShopEase</span></h1>
          <p className={`text-md 
            ${
              darkmode
              ?'text-indigo-50'
              :'text-gray-600'
            }`}>Explore top-rated items, seamless shopping, and unbeatable styles all in one place.</p>
          <div className='flex justify-center gap-4'>
            <Link to="/products" className="inline-flex items-center space-x-2 bg-indigo-600 text-white px-8 py-3.5 rounded-xl font-bold shadow-lg hover:bg-indigo-500 transition-colors">
              <span>Shop Now</span> <FiArrowRight />
            </Link>
            <Link to="/register" className={`outline inline-flex items-center space-x-2  px-8 py-3.5 rounded-xl font-bold shadow-lg  transition-colors
              ${
                darkmode
                ?'text-white hover:bg-gray-700'
                :'text-gray-900 hover:bg-gray-300'
              }`}>
              <span>Create Account</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className={`text-2xl font-bold ${darkmode ? 'text-indigo-50' : 'text-indigo-950'}`}>
            Featured Products
          </h2>
          <Link to="/products" className="text-indigo-600 font-semibold hover:underline">
            View All
          </Link>
        </div>

        {loading ? (
          <Loader />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

    </div>
  );

}

export default Home
