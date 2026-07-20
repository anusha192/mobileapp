import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronLeft, Tag, Zap, ShoppingCart } from "lucide-react";
import { initialProducts } from "../components/data/produt";
import { useCart } from "../context/Cartcontext";
const Productdetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
 const { addToCart } = useCart();  
  useEffect(() => {
    const foundProduct = initialProducts.find(
      (data) => data.id === Number(id)
    );
    setProduct(foundProduct);
  }, [id]);

  // Loading or Product Not Found
  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white text-2xl">
        Product Not Found
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 md:px-8 bg-gray-900 min-h-screen rounded-2xl shadow-2xl my-8 p-6 md:p-12 border border-gray-800">
      {/* Back Button */}
      <Link to="/">
        <button className="cursor-pointer flex items-center text-gray-400 hover:text-pink-400 transition duration-150 mb-12 font-semibold text-lg">
          <ChevronLeft className="w-6 h-6 mr-1" />
          <span>Back to all Products</span>
        </button>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Product Image */}
        <div className="w-full flex justify-center">
          <img
            src={product.image}
            alt={product.name}
            className="w-[400px] h-[400px] object-cover rounded-2xl shadow-2xl shadow-gray-950/50 border-4 border-gray-800"
          />
        </div>

        {/* Product Details */}
        <div className="flex flex-col justify-between">
          <div>
            <h1 className="text-4xl font-extrabold text-white mb-4 leading-tight tracking-tight">
              {product.name}
            </h1>

            <p className="text-3xl font-extrabold text-pink-400 mb-6">
              ₹ {product.price.toFixed(2)}
            </p>

            <h2 className="text-xl font-bold text-gray-200 mb-2 border-b border-pink-900/50 pb-2 flex items-center space-x-2">
              <Tag className="w-5 h-5 text-pink-500" />
              <span>Product Overview</span>
            </h2>

            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              {product.description}
            </p>

            <ul className="space-y-3 text-gray-300 p-4 bg-gray-800 rounded-xl border border-gray-700">
              <li className="flex items-center space-x-3 text-lg">
                <Zap className="w-5 h-5 text-pink-500" />
                <span>High-Quality, Professional Grade Materials</span>
              </li>

              <li className="flex items-center space-x-3 text-lg">
                <Zap className="w-5 h-5 text-pink-500" />
                <span>Comprehensive 1-Year Manufacturer Warranty</span>
              </li>

              <li className="flex items-center space-x-3 text-lg">
                <Zap className="w-5 h-5 text-pink-500" />
                <span>Immediate Shipping for In-Stock Items</span>
              </li>
            </ul>
          </div>

          {/* Buttons */}
          <div className="mt-8 space-y-4 flex flex-col">
         <button
  onClick={() => addToCart(product)}
  className="w-full py-3 bg-pink-600 text-white font-bold rounded-full shadow-lg shadow-pink-800/50 hover:bg-pink-700 transition duration-300 flex items-center justify-center gap-2 cursor-pointer"
>
  <ShoppingCart size={20} /> 
  


  <span>Add to Cart</span>
</button> *

            <Link
              to="/"
              className="text-center w-full py-3 border-2 border-pink-600 text-pink-400 font-bold rounded-full cursor-pointer hover:bg-pink-900/50 transition duration-300 uppercase tracking-wider"
            >
              Keep Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Productdetails;