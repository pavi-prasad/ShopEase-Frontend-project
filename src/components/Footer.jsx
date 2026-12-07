import React, { useContext } from 'react'
import ThemeContext from '../contexts/ThemeContext'

const Footer = () => {
  const { darkmode } = useContext(ThemeContext)
  
  return (
    <footer className={`py-8 border-t transition-colors ${
      darkmode
        ? 'bg-gray-900 text-gray-400 border-gray-800'
        : 'bg-gray-100 text-gray-600 border-gray-200'
    }`}>
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className={`font-semibold text-lg ${darkmode ? 'text-gray-200' : 'text-gray-800'}`}>ShopEase</p>
        <p className="mt-2 text-sm">Your ultimate frontend e-commerce destination powered by React & FakeStoreAPI.</p>
        <p className="mt-4 text-xs">&copy; {new Date().getFullYear()} ShopEase. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer