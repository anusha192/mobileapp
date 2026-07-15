import React from 'react'
import { House ,ShoppingCart} from 'lucide-react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <header className="sticky top-0 bg-gray-950/95 backdrop-blur-md text-white shadow-2xl shadow-gray-950/70 border-b border-pink-900">
      
      <div className="container mx-auto px-5 py-5 flex justify-between items-center">
        
        {/* Logo */}
        <Link to="/">
          <div className="flex items-center space-x-3 cursor-pointer">
            <House className="w-8 h-8 text-pink-400 drop-shadow-lg" />
            <h1 className="text-4xl font-extrabold tracking-widest uppercase">
              ANU <span className="text-pink-400">STORE</span>
            </h1>
          </div>
        </Link>

        {/* Nav */}
        <nav className="flex items-center space-x-6">
          
          <Link
            to="/cart"
            className="relative p-3 bg-pink-500 rounded-xl hover:bg-pink-500/20 transition duration-200 border border-pink-400/50 shadow-lg cursor-pointer"
          >

            <ShoppingCart className='w-6 h-6 text-pink-800'/>
          
          </Link>

        </nav>

      </div>
    </header>
  )
}

export default Navbar