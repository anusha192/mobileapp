import React from 'react'
import { createContext ,useContext} from 'react'
const CartContext = createContext();
import { initialProducts } from '../components/data/produt';
  


 export const CartProvider = (props) => {
    const product=initialProducts;
  return (
   <CartContext.Provider value={{product}}>{props.children}</CartContext.Provider>
  )
}



export const useCart=() => {
    return useContext(CartContext);
};