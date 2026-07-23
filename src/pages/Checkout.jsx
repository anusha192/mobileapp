import React from "react";
import { useCart } from "../context/Cartcontext";
import { Package, MapPin  } from "lucide-react";
import { useState } from "react";
import Orderconfiratiom from "./Orderconfiratiom";

const Checkout = () => {
  const {cartTotal ,clearCart} =useCart()
  const [deliverydetails, SetDeliverydetails] = useState({
    name: "",
    address: "",
    city: "",
    zip: "",
  });
  const [isConfirmed, setISConfirmed] = useState(false)
 
  const handleChange =(e)=>{
  const{name ,value} =e.target
  SetDeliverydetails (prev=>({...prev ,[name]:value}))
 }

 const handleSubmit =(e)=>{
  e.preventDefault();
  clearCart();
  setISConfirmed(true);

 }
 if(isConfirmed) return <Orderconfiratiom deliverydetails={deliverydetails}/>
  return (
    <>
      <div className="container mx-auto px-4 md:px-8 pt-8 ">
        <h2 className="text-5xl font-extrabold text-white mb-10 tracking-tight">
          Finalize Order
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 p-8 bg-gray-900 rounded-2xl shadow-2xl border border-gray-800">
            <h3 className="text-3xl font-bold text-pink-400 mb-6 flex items-center space-x-3 border-b border-gray-700 pb-4 ">
              <MapPin className="w-7 h-7 text-pink-500" />
              <span>Shipping information</span>
            </h3>
            <form className="space-y-6" onSubmit={handleSubmit}>
              {Object.keys(deliverydetails).map((key) => {
                <div key={key}>
                  <label
                    htmlFor={key}
                    className="block text-sm font-semibold text-gray-300 capitalize mb-1"
                  >
                    {key === "zip" ? "Pin Code" : key}
                  </label>
                  <input
                    type={key === "zip" ? "number" : "text"}
                    id={key}
                    name={key}
                    value={deliverydetails[key]}
                    onChange={handleChange}
                    required
                    className="mt-1 block w-full px-5 py-3 border border-gray-700 rounded-xl shadow-inner text-white bg-gray-800 placeholder-g500"
                  />
                </div>;
              })}
              <div className="pt-6">
                <button
                type='submit'
                  to={"/checkout"}
                  className="w-full  py-4 bg-pink-600 text-white font-extrabold  text-xl rounded-full shadow-lg shadow-pink-800/50 hover:bg-pink-700 transition duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {/* <Zap size={20} /> */}
                  <span>₹ PAY AND CONFIRM ORDER
                    (  ₹{cartTotal .toFixed(2)})
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Checkout;
