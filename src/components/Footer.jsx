import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {


  return (

    <div className="row bg-primary text-light p-5">
      <div className='col-lg-4'>
        <h3 className='text-light'><i class="fa-solid fa-store text-warning"></i> Fashion Store</h3>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae impedit nostrum explicabo corporis iure excepturi soluta voluptatibus, rerum facilis placeat temporibus magni quasi quod, aperiam ratione quidem nobis itaque amet?</p>
        <p>code is licensed by luminar</p>


        <p>currently v58.3.2</p>
      </div>
      <div className='col-lg-2'>
        <h3>Links</h3>

       <div className='mt-4'>
         <Link to='/' className='text-light text-decoration-none'>Home</Link><br/>
        <Link to='/cart'className='text-light text-decoration-none'>Cart</Link><br/>
         <Link to='/wishlist'className='text-light text-decoration-none'> Wishlist</Link>

       </div>
       


      </div>
      <div className='col-lg-2'> 
        <h3 >Guides</h3>
         <div className='mt-4'>
         <Link to='/' className='text-light text-decoration-none'>React</Link><br/>
        <Link to='/'className='text-light text-decoration-none'>react Bootstrap</Link><br/>
         <Link to='/'className='text-light text-decoration-none'>Router</Link>

       </div>
       </div>
      <div className='col-lg-4'>
        <h3 className='text-light'>Contact Us</h3>
        <div className='d-flex align-items-center justify-content-between m-1'>

          <input className='form-control ' placeholder='enter email'/>


          <button className='btn btn-success ms-2'><i class="fa-solid fa-arrow-right"></i></button>

       



        </div>
          <div className=' mt-4 d-flex align-items-center justify-content-between'>

        <a href="" ><i className='fa-brands fa-facebook  fa-xl text-warning' ></i></a>
         <a href="" ><i className='fa-brands fa-twitter  fa-xl text-warning' ></i></a>
          <a href="" ><i className='fa-brands fa-instagram fa-xl text-warning' ></i></a>
           <a href="" ><i className='fa-brands fa-github  fa-xl text-warning' ></i></a>
           <a href="" ><i className='fa-brands fa-linkedin fa-xl text-warning' ></i></a>
            <a href="" ><i className='fa-solid fa-phone fa-xl text-warning' ></i></a>


       
         </div>
      </div>
    </div>
  )
}

export default Footer