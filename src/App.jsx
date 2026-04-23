import React from 'react'
import Navbar from './components/Navbar'
import Produtlist from './pages/Produtlist'
import Cart from './pages/Cart'
import  Checkout  from './pages/Checkout'
import Productdetails from './pages/Productdetails'
import Searchfilter from './components/Searchfilter'
import Footer from './components/Footer'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
const App = () => {
  return (
    <>

    <Router>
      <div className='min-h-screen bg-gray-900 font-sans text-white'>
        <Navbar/>
        {/* <Searchfilter/> */}
        {/* <Produtlist/> */}
  
      
  

      <Routes>
        <Route path='/' element={<Produtlist/>}/>
        <Route path='/product/:id' element={<Productdetails/>}/>
         <Route path='/cart' element={<Cart/>}/>
          <Route path='/checkoput' element={<Checkout/>}/>
          


        
      </Routes>
      
      
      <Footer/>
          </div>
    </Router>
    
    </>
  )
}

export default App

