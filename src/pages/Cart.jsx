import React from 'react'
import Header from '../components/Header'
import { useNavigate } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { deleteCartItem, emptyCart, increment } from '../redux/slice/cartSlice'
import { decrement } from '../redux/slice/cartSlice'



function Cart() {
  const cartitem = useSelector((state) => state.cart)
  const navigate = useNavigate()
  const dispatch = useDispatch()
  console.log(cartitem);

  function handleIncrement(cartproduct) {

    console.log(cartproduct.id);

    const exist = cartitem.find(i=>i.id == cartproduct.id)
    console.log(exist);

    if(exist){
      dispatch(increment(cartproduct))
      alert('product quantity incremented')
    }
  }

  function handledecrement(cartproduct){
    const exist = cartitem.find(i=>i.id==cartproduct.id)
    if(exist.quantity>1){
      dispatch(decrement(cartproduct))
    }
    else{
      dispatch(deleteCartItem(cartproduct))
    }
  }

 return (
    <>
      <Header />
      <h3 style={{ color: 'red' }}>Cart Summary</h3>
      <div className='container'>
        <div class='row m-2'>


          <div className='col-md-8 d-flex justify-contents-center flex-column'>

            {
              cartitem.length>0?
              
                <table className='table'>
               <thead>
                <tr>
                  <th>#</th>
                  <th>Title</th>
                  <th>Image</th>
                  <th>Quantity</th>
                  <th>Price</th>
                  <th>...</th>
                </tr>
              </thead>
              <tbody>
                {
                  cartitem?.map((items,index)=>(
                    <tr>
                  <td>{index+1}</td>
                  <td>{items?.title}</td>
                  <td><img width="30px" src={items?.thumbnail} alt="'product" /></td>

                  <td>
                    <div className='d-flex flex-row'>
                      <button onClick={()=>handledecrement(items)} className='btn'>-</button>
                       <input type="text" value={items.quantity} style={{width:'30px',}}/>
                      <button onClick={()=>handleIncrement(items)} className='btn'>+</button></div>
                  </td>
                  <td>{Math.ceil(items.totalprice)}</td>
                  <td><button onClick={()=>{dispatch(deleteCartItem(items))}} className='btn'><i class="fa-solid fa-trash " style={{ color: 'red' }}></i></button></td>

                </tr>
                  ))
                }
              </tbody>
            </table>
             
              :
                <div>
                  <img src="https://tse2.mm.bing.net/th/id/OIP.nzFjPWPbh9nRZS1lBb-VawAAAA?cb=12&pid=ImgDet&ucfimg=1&w=202&h=131&c=7&dpr=1.3&o=7&rm=3" alt="" />
                </div>  
            }


            <div>
              <button onClick={()=>{
                dispatch(emptyCart())
              }} className='btn btn-danger me-3'>Empty Cart</button>
              <button onClick={()=>{navigate('/')}} className='btn btn-info'>Shop More</button>
            </div>

          </div>

          <div className='col-md-4'>
            <div className='d-flex align-items-center border rounded shadow flex-column p-2'>
              <h3>Total Item:<span style={{ color: 'red' }}>{cartitem.length}</span></h3>
              <h2>Total Amount:<span style={{ color: 'red' }}>{Math.ceil(cartitem?.reduce((alltotal,price)=>alltotal+price.totalprice,0))}</span></h2>
              <button onClick={()=>{alert('your order has been placed'),dispatch(emptyCart())}} className='btn btn-primary'>CHECKOUT</button>
            </div>




          </div>
        </div>
      </div>
    </>

  )
}

export default Cart