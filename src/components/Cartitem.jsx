import React from "react";
import { useCart } from "../context/Cartcontext";
import { X } from "lucide-react";

const Cartitem = ({ item }) => {
  const { addToCart, removeFromCart } = useCart();

  const increaseQ = () => addToCart(item);
  const descreasedQ = () => removeFromCart(item.id);

  return (
    <div className="flex items-center justify-between p-4 sm:p-6 mb-4 bg-gray-900 rounded-xl shadow-2xl border border-gray-800 hover:border-orange-600/50 transition duration-300">

      {/* Left Side */}
      <div className="flex items-center space-x-4 flex-1">
        <img
          src={item.image}
          alt={item.name}
          className="w-24 h-24 object-cover rounded-lg border-2 border-gray-700"
        />

        <div>
          <h3 className="text-xl font-bold text-white">
            {item.name}
          </h3>

          <p className="text-lg text-pink-400 font-semibold">
            ₹{item.price.toFixed(2)}
          </p>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-3 ">

        <div className="flex items-center border border-gray-700 rounded-full overflow-hidden shadow-lg">

          <button
            onClick={descreasedQ}
            className="w-10 h-10 flex items-center justify-center bg-gray-800 text-white hover:bg-gray-700 transition"
          >
            -
          </button>

          <span className="w-10 h-10 flex items-center justify-center bg-gray-900 text-white font-bold">
            {item.quantity}
          </span>

          <button
            onClick={increaseQ}
            className="w-10 h-10 flex items-center justify-center bg-gray-800 text-white hover:bg-gray-700 transition"
          >
            +
          </button>

        </div>
        <p className="font-extrabold text-orange-399 w-24  pl-2 text-right hidden md:block">  ₹{(item.price*item.quantity).toFixed(2)}

        </p>
        <button onClick={()=>removeFromCart(item.id,true)}
          className="p-3 bg-red-800/20 rounded-full hover:bg-red-800/40 transition duration-150 shadow-md">
          <X className='w-5 h-5'/>
        </button>

      </div>

    </div>
  );
};

export default Cartitem;