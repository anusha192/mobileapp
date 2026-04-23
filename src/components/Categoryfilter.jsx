import React from 'react'
import { initialProducts } from './data/produt'
import { Tag } from 'lucide-react'

const availableCategories = [
  "All",
  ...new Set(initialProducts.map(p => p.category))
]

const Categoryfilter = () => {
  const selectedcategory='Phone';
  return (
    <>
    <div className=' flex flex-wrap gap-3  border-b border-gray-800 pb-6'>
      <Tag className=' w-5 h-5 text-pink-500 mt-2 mr-2  hidden sm:block '/>
       {availableCategories.map(category=>(
        <button key={category} className={`px-5 py-2 text-sm font-bold rounded-full transition duration-200 shadow-md ${selectedcategory===category?'bg-pink-600 text-white shadow-pink-800/50' : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-pink-400 border-gray-700'}`}>{category}</button>
       ))}

      
    </div>
    </>
  )
}

export default Categoryfilter