import React, { useState } from 'react'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Products from './pages/Products'
import Business from './pages/Business'
import ItemList from './components/ItemList'

const App = () => {

         const [category, setCategory] = useState("All")


  return (
    <div>
           <Navbar />
                     
           <Routes>
            <Route path='/' element={<Home category={category} setCategory={setCategory} />} />
             <Route path='/products' element={<Products category={category} setCategory={setCategory} />} />
            <Route path='/business' element={<Business />} />
           </Routes> 
    </div>
  )
}

export default App