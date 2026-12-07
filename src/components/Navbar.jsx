import React, { useContext , useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiShoppingBag } from "react-icons/fi";
import { FiShoppingCart } from 'react-icons/fi';
import { FiHome } from "react-icons/fi";
import { FiSun } from 'react-icons/fi';
import { FiMoon } from 'react-icons/fi';
import { FiUser } from 'react-icons/fi';
import { FiLogOut } from 'react-icons/fi';
import { FiMenu } from 'react-icons/fi';
import ThemeContext from '../contexts/ThemeContext';
import AuthContext from '../contexts/AuthContext';


const Navbar = () => {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const {darkmode,changeTheme} = useContext(ThemeContext)
  const {logout ,currentUser} = useContext(AuthContext)


  const closeMenu = () => setMenuOpen(false)
  
  return (
    <nav className={`sticky shadow-md transition-colors top-0 z-50 ${darkmode ?'bg-gray-900 ' : 'bg-white'}`}>
    <div className='flex max-w-7xl mx-auto justify-between items-center  px-4 sm:px-6 lg:px-8 h-16'>
      
  
      <Link className={`flex justify-center items-center gap-2 text-2xl font-bold  ${darkmode ? 'text-indigo-400':'text-indigo-600'}`} 
      to ={'/'}><FiShoppingBag size={27} className={` ${darkmode? ' text-gray-100' : ''}`}/> ShopEase</Link>

   
      <div className='hidden md:flex items-center space-x-6 font-medium'>
        <Link className={`flex justify-center items-center gap-2 ${darkmode?'hover:text-indigo-400 text-gray-200'  : 'hover:text-indigo-600  text-gray-600'}`}
        to={'/'}><FiHome size={18}/> Home</Link>
        <Link className={`flex justify-center items-center gap-2 ${darkmode?'hover:text-indigo-400 text-gray-200' : 'hover:text-indigo-600 text-gray-600'}`} 
        to={'/products'}><FiShoppingBag size={18}/>Products</Link>
        <Link className={`flex justify-center items-center gap-2 ${darkmode?'hover:text-indigo-400 text-gray-200' : 'hover:text-indigo-600 text-gray-600'}`}
        to={'/cart'}><FiShoppingCart size={18}/>Cart</Link>
      </div>

      <div className='flex space-x-4 font-medium items-center'>
        <button className={`p-2 rounded-xl shadow-2xl  ${darkmode? 'hover:bg-gray-800 text-gray-200' : 'hover:bg-gray-100 text-gray-700'}`} onClick={() =>{
          changeTheme()
        }}>
          {
            darkmode ? <FiSun size={20} className='text-amber-500'/> : <FiMoon size={20}/>
          }
        </button>

          {
              currentUser ?<div className='flex items-center space-x-2 '>
        <Link className={`flex space-x-3 items-center p-2 rounded-2xl ${darkmode?'bg-gray-100 text-indigo-400':'bg-indigo-600 text-white'}`}><FiUser size={18}/>{currentUser.username}</Link>
        <button className={`flex space-x-3 items-center  p-2 rounded-2xl ${darkmode ? 'text-red-500 hover:bg-red-300 bg-red-200' :'text-red-700 hover:bg-red-300 bg-red-200'}`}
        onClick={() =>{
          logout()
          navigate('/login')
        }}>
               <FiLogOut size={18}/>Logout
        </button>
        
        </div>
        :
        <div className='flex items-center space-x-2'>
          <button>
              <Link to={'/login'} className={`flex space-x-3 items-center px-2 py-1 rounded-lg ${darkmode?'bg-indigo-400 hover:bg-indigo-500 text-white':'bg-indigo-600 hover:bg-indigo-700 text-white'}`}>Login</Link>
          </button>
          <button className={`px-3 py-1.5 text-sm font-medium rounded-lg p-2 ${darkmode?'bg-indigo-400 hover:bg-indigo-500 text-white':'bg-indigo-600 hover:bg-indigo-700 text-white'}`}>
             <Link to={'/register'} className={`flex space-x-3 items-center`}>Register</Link>
          </button>
       
        </div>
        }

        <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className={`md:hidden p-2 rounded-xl ${darkmode ? 'hover:bg-gray-800 text-gray-200' : 'hover:bg-gray-100 text-gray-700'}`}
          >
            <FiMenu size={22} />
          </button>

        
      </div>
    </div>

    {menuOpen && (
        <div className={`md:hidden px-4 py-3 space-y-2 font-medium border-t ${darkmode ? 'bg-gray-900 border-gray-800 text-gray-200' : 'bg-white border-gray-200 text-gray-600'}`}>
          <Link onClick={closeMenu} className={`flex items-center gap-2 py-2 ${darkmode ? 'hover:text-indigo-400 text-gray-200' : 'hover:text-indigo-600 text-gray-600'}`} to={'/'}><FiHome size={18} /> Home</Link>
          <Link onClick={closeMenu} className={`flex items-center gap-2 py-2 ${darkmode ? 'hover:text-indigo-400 text-gray-200' : 'hover:text-indigo-600 text-gray-600'}`} to={'/products'}><FiShoppingBag size={18} />Products</Link>
          <Link onClick={closeMenu} className={`flex items-center gap-2 py-2 ${darkmode ? 'hover:text-indigo-400 text-gray-200' : 'hover:text-indigo-600 text-gray-600'}`} to={'/cart'}><FiShoppingCart size={18} />Cart</Link>
        </div>
      )}
      
    </nav>
  )
}

export default Navbar
