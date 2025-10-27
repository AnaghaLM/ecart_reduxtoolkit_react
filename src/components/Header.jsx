import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

import Badge from 'react-bootstrap/Badge';
import { useDispatch } from 'react-redux';
import { searchProducts } from '../redux/slice/productSlice';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';



function Header({insideHome}) {
  const wishlist=useSelector(state=>state.wishlist)
     const cartitem = useSelector((state) => state.cart)
  const dispatch=useDispatch()
  return (
   <Navbar expand="lg" className="bg-primary">

      <Container>

        <Navbar.Brand href="#home" className='text-light  fw-bold fd-3 ms-0'><i class="fa-solid fa-store text-warning"></i> Fashion Store</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        {
          insideHome &&
          <input  onChange={(e)=>dispatch(searchProducts(e.target.value.toLowerCase()))} type="text" className="form-control w-50 ms-5" placeholder="search any product" name="" id=""/>}

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">

            
              <Link to={'/wishlist'}> <i className="fa-solid fa-heart fa-xl"></i>
             <Badge bg="warning">{wishlist?.length}</Badge></Link>
             
             


           
              
              <Link to={'/cart'}><i className="fa-solid fa-cart-shopping fa-xl text-success"></i>
             <Badge bg="warning">{cartitem?.length}</Badge></Link>
              
             
            
           
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Header