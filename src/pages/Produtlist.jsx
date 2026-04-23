import React from 'react'
import Searchfilter from '../components/Searchfilter'
import Categoryfilter from '../components/Categoryfilter'
import { useCart } from '../context/Cartcontext'
const Produtlist = () => {
const {product}=useCart();
  return (
    
    <>
    <div className="container mx-auto px-4 md:px-8">
    <Searchfilter/>
    <Categoryfilter/>
    <h2 className='text-2xl font-extrabold mx-auto px-4 md:px-4 pt-4'>Feature Gear {product.length} Items</h2>
    </div>
    </>
  )
}

export default Produtlist
