import React from 'react'
import Navbar from './components/Navbar'
import Produtlist from './pages/Produtlist'
import Cart from './pages/Cart'
import  Checkout  from './pages/Checkout'
import Productdetails from './pages/Productdetails'
import Searchfilter from './components/Searchfilter'
import Footer from './components/Footer'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer, toast ,Bounce } from 'react-toastify';
const App = () => {
  return (
    <>

    <Router>

      <ToastContainer
position="top-right"
autoClose={1500}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="dark"
transition={Bounce}
/>
      <div className='min-h-screen bg-gray-900 font-sans text-white'>
        <Navbar/>
        
  
      
  

      <Routes>
        <Route path='/' element={<Produtlist/>}/>
        <Route path='/product/:id' element={<Productdetails/>}/>
         <Route path='/cart' element={<Cart/>}/>
          <Route path='/checkout' element={<Checkout/>}/>
          


        
      </Routes>
      
      
      <Footer/>
          </div>
    </Router>
    
    </>
  )
}

export default App


