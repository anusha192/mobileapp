import React, { createContext, useContext, useState } from "react";
import { initialProducts } from "../components/data/produt";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart ,setCart]=useState([]);
  const product = initialProducts;

  const addToCart = (product) => {
   setCart((prevCart)=>{
    const eistingItem =prevCart.find((item)=>item.id===product.id);
    if(existingItem){
      return prevCart.map((item)=>
      item.id===product.id
      ?{...item, quantity:item.quantity +1}
      : item
      
      );

    
    }
    else{
      return[...prevCart,{...product, quantity:1}];
    }

   });
  };

  return (
    <CartContext.Provider value={{ product, addToCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);