import React, { createContext, useContext, useMemo, useState } from "react";
import { initialProducts } from "../components/data/produt";
import { ToastContainer, toast ,Bounce } from 'react-toastify';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart ,setCart]=useState([]);
  const product = initialProducts;

  const addToCart = (product) => {
    toast.success('Item added to cart', {
position: "top-right",
autoClose: 1500,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "dark",
transition: Bounce,
});
   setCart((prevCart)=>{
    const existingItem =prevCart.find((item)=>item.id===product.id);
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

  //remove item from cart
const removeFromCart = (productId , removeAll=false)=>{
   toast.success('Item removed from cart', {
position: "top-right",
autoClose: 1500,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "dark",
transition: Bounce,
});
  setCart((prevCart)=>{
    const existingItem =prevCart.find((item)=>item.id===productId);
     if(!existingItem) return prevCart;

     if(removeAll || existingItem.quantity ===1){
      return prevCart.filter((item)=> item.id !==productId);
     }
     else{
      return prevCart.map((item)=>
        item.id === productId
        ?{...item,quantity: item.quantity -1}: item
      )
     }
  

   });
}
const clearCart=()=>setCart([]);
const cartCount = useMemo(()=>cart.reduce((total,item)=>total+item.quantity,0),[cart]);
const carttotal = useMemo(()=>cart.reduce((total,item)=>total+ item.price *item.quantity,0),[cart]);
  return (
    <CartContext.Provider value={{ product, addToCart,cart,removeFromCart, clearCart ,cartCount,carttotal }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);