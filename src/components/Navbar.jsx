import React from "react";
import { House, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../context/Cartcontext";

const Navbar = () => {
  // Context बाट cartCount निकाल्ने
  const { cartCount } = useCart();

  return (
    <header className="sticky top-0 z-50 bg-gray-950/95 backdrop-blur-md text-white shadow-2xl shadow-gray-950/70 border-b border-pink-900 z-50">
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

        {/* Cart Button */}
        <Link
          to="/cart"
          className="relative p-3 bg-pink-500 rounded-xl hover:bg-pink-600 transition duration-200 border border-pink-400/50 shadow-lg cursor-pointer"
        >
          <ShoppingCart className="w-6 h-6 text-white" />

          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 flex items-center justify-center bg-red-600 text-white text-xs font-bold rounded-full w-6 h-6">
              {cartCount}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
};

export default Navbar;