import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import {Route,Routes} from 'react-router-dom'
import './App.css'
import Wishlist from './pages/Wishlist'
import Home from './pages/Home'
import Cart from './pages/Cart'
import View from './pages/View'
import Footer from './components/Footer'
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous"></link>
function App() {
 

  return (
    <>  <Routes>
      <Route path='/' element={<Home/>}/>
        <Route path='/cart' element={<Cart/>}/>
          <Route path='/wishlist' element={<Wishlist/>}/>
            <Route path='/view/:id' element={<View/>}/>




         </Routes>

         <Footer/> 
         
         
          </>

  




















        
           

      
   

  )
}

export default App
