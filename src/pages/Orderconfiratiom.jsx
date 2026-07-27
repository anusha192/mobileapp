import React from 'react'
import { CheckCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
const Orderconfiratiom = ({deliverydetails}) => {
  return (
    <div className="container mx-auto md:px-8 pt-12">
      <div className='p-12 bg-gray-900 rounded-3xl shadow-2xl max-w-2xl mx-auto text-center mt-12 border-green-700 text-white '>
        <CheckCircle className='w-24 h-24 text-green-500 mx-auto mb-6 drop-shadow-lg '
        />
        <h2 className='text-4xl font-extrabold text-white mb-4  '>Order Confirmed!</h2>
        <p className='text-lg text-gray-300 mb-6'>Your transaction is complete . A confirmation email has been sent to your account</p>
       <div className='p-6 w-auto  bg-green-900/30 border border-green-700 rounded-xl fint-mono text-left inline-block text-green-300 text-sm'>
       <p className='font-semibold   h-12 text-lg mb-1 '>
        {deliverydetails?.name}
       </p>
       
       <p>{deliverydetails?.address}</p>
       <p>{deliverydetails?.city},{deliverydetails?.zip}</p>
       </div>
       <Link to ={'/'}
 
  className="  mx-auto mt-10 py-5 px-5 bg-pink-600 text-white font-extrabold  rounded-full shadow-lg shadow-pink-800/50 hover:bg-pink-700 transition duration-300 flex items-center justify-center gap-2 cursor-pointer"
>
 Continue shopping
</Link> 
      
      
      </div>

    </div>
  )
}

export default Orderconfiratiom