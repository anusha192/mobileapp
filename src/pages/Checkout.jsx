  
import React, { useState } from "react";
import { useCart } from "../context/Cartcontext";
import { Package, MapPin } from "lucide-react";
import Orderconfiratiom from "./Orderconfiratiom";

const Checkout = () => {
  const { carttotal, clearCart, cart } = useCart();

  const [deliverydetails, SetDeliverydetails] = useState({
    name: "",
    address: "",
    city: "",
    zip: "",
  });

  const [isConfirmed, setISConfirmed] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    SetDeliverydetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    clearCart();
    setISConfirmed(true);
  };

  if (isConfirmed)
    return <Orderconfiratiom deliverydetails={deliverydetails} />;

  return (
    <div className="container mx-auto px-4 md:px-8 pt-8">
      <h2 className="text-5xl font-extrabold text-white mb-10 tracking-tight">
        Finalize Order
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Shipping Form */}
        <div className="lg:col-span-2 p-8 bg-gray-900 rounded-2xl shadow-2xl border border-gray-800">
          <h3 className="text-3xl font-bold text-pink-400 mb-6 flex items-center space-x-3 border-b border-gray-700 pb-4">
            <MapPin className="w-7 h-7 text-pink-500" />
            <span>Shipping Information</span>
          </h3>

          <form onSubmit={handleSubmit} className="space-y-6">
            {Object.keys(deliverydetails).map((key) => (
              <div key={key}>
                <label
                  htmlFor={key}
                  className="block text-sm font-semibold text-gray-300 capitalize mb-2"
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
                  className="w-full px-5 py-3 border border-gray-700 rounded-xl bg-gray-800 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
            ))}

            <button
              type="submit"
              className="w-full py-4 bg-pink-600 text-white font-extrabold text-xl rounded-full shadow-lg shadow-pink-800/50 hover:bg-pink-700 transition duration-300 cursor-pointer"
            >
              PAY AND CONFIRM ORDER (₹{carttotal.toFixed(2)})
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1 p-8 bg-gray-900 rounded-2xl sticky top-20 h-fit border border-gray-800">
          <h3 className="text-3xl font-bold text-white mb-5 border-b border-gray-700 pb-3 flex items-center gap-2">
            <Package className="w-6 h-6 text-pink-400" />
            <span>Summary</span>
          </h3>

          <div className="space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex justify-between border-b border-gray-800 pb-2"
              >
                <span className="truncate text-gray-300">
                  {item.name} × {item.quantity}
                </span>

                <span className="font-medium text-orange-300">
                  ₹{(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}

            <div className="pt-4 space-y-4">
              <div className="flex justify-between text-lg text-gray-300">
                <span>Subtotal:</span>
                <span className="font-semibold text-white">
                  ₹{carttotal.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between text-lg text-gray-300">
                <span>Shipping:</span>
                <span className="font-semibold text-green-400">Free</span>
              </div>

              <div className="flex justify-between pt-4 border-t border-gray-700">
                <span className="text-2xl font-bold text-white">
                  Total Due:
                </span>

                <span className="text-3xl font-extrabold text-green-400">
                  ₹{carttotal.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;