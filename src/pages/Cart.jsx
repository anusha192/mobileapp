import React from 'react'
import { useCart } from '../context/Cartcontext';
import { Link } from 'react-router-dom';
import { ChevronLeft, Zap } from 'lucide-react';
import Cartitem from '../components/Cartitem';

const Cart = () => {
  const { cart, carttotal, cartCount } = useCart();

  return (
    <div className='container mx-auto px-4 md:px-8 pt-8'>

      <div className="flex items-center mb-10">
        <Link
          to='/'
          className='flex items-center text-pink-400 hover:text-pink-300 transition duration-150 font-semibold text-lg'
        >
          <ChevronLeft className='w-6 h-6 mr-1' />
          <span>Back to Store</span>
        </Link>
      </div>

      <h2 className='text-4xl font-extrabold text-white mb-10 tracking-tight'>
        Shopping Cart ({cartCount})
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

        <div className='lg:col-span-2 space-y-4'>
          {cart.map((item) => (
            <Cartitem key={item.id} item={item} />
          ))}
        </div>

        <div className='lg:col-span-1 p-8 bg-gray-900 rounded-2xl sticky top-20 h-fit border border-gray-800'>

          <h3 className='text-3xl font-bold text-white mb-5 border-b border-gray-700 pb-3 flex items-center space-x-2'>
            <ChevronLeft className='w-6 h-6 text-pink-400' />
            <span>Order Total</span>
          </h3>

          <div className='space-y-4 text-gray-400'>

            <div className='flex justify-between text-xl'>
              <span>Subtotal:</span>
              <span className='font-semibold text-white'>
                ₹{carttotal.toFixed(2)}
              </span>
            </div>

            <div className='flex justify-between text-xl'>
              <span>Shipping (Express):</span>
              <span className='font-semibold text-green-400'>
                Free
              </span>
            </div>

            <div className='flex justify-between pt-6 border-t border-gray-700 text-xl'>
              <span className='text-2xl font-extrabold text-white'>
                Estimated Total:
              </span>
              <span className='font-extrabold text-2xl text-green-400'>
                ₹{carttotal.toFixed(2)}
              </span>
            </div>
          </div>
            
            <Link to ={'/checkout'}
 
  className="w-full mt-8 py-4 bg-pink-600 text-white font-extrabold  text-xl rounded-full shadow-lg shadow-pink-800/50 hover:bg-pink-700 transition duration-300 flex items-center justify-center gap-2 cursor-pointer"
>
  <Zap size={20} /> 
  <span>Proceed Securely</span>
</Link> 
<p className='text-xs text-gray-500 text-center mt-4'>All transaction are encrypted and secure.</p>
 
        </div>

      </div>

    </div>
  )
}

export default Cart;