
import Header from '../components/Header'
import { useParams } from 'react-router-dom'
import { useEffect,useState } from 'react'
import { addToWishlist } from '../redux/slice/wishlistSlice'
import { useSelector,useDispatch } from 'react-redux'
import { addTocart } from '../redux/slice/cartSlice'


function View() 
{
  const {id}=useParams()
  console.log(id);
  const[product,setProduct]=useState()
  console.log(product)
  const wishlist=useSelector(state=>state.wishlist)
  const dispatch=useDispatch()
  const cartlist = useSelector(state=>state.cart)
  useEffect(() => {
  
if(localStorage.getItem("allProducts"))
{
     const   allProducts=JSON.parse(localStorage.getItem("allProducts"))
      setProduct(allProducts.find(pro=>pro.id==id))
}


  }, [ ])



   const handleWishlist=()=>{

    const existingProduct=wishlist.find(pro=>pro.id==product.id)


    if(existingProduct)

      {

        alert("product already added...please add another one")
      }
      else{
        dispatch(addToWishlist(product))
      }





   }

  function handleCart(productitem) {

    const exist=cartlist.find(i=>i.id==productitem.id)
    console.log(exist);
    
    
    if (exist) {
      alert('product quatity incremented')
      dispatch(addTocart(productitem))
      
      
    } else {
      dispatch(addTocart(productitem))
      console.log("2")
}}




  
  return (
    <>
    <Header/>
    
     <div className="container">
        <div className="row">
          <div className="col-md-6 ">
           <img
                src={product?.thumbnail}
                alt=""
                width={"60%"}
              />
            </div>

              <div className="col-md-6 ">
                <div className="d-flex flex-column  justify-content-center p-3">

                <h4>{product?.title}</h4>

            <h4 className='text-success'>{product?.price}</h4>
            <p>{product?.description}</p>

            <div className='d-flex  justify-content-between'>
              <div>
                <button className='btn' onClick={()=>handleWishlist()}>
                  <i class="fa-solid fa-heart-circle-plus fs-2" style={{color:"red" }} ></i></button>
                
                
                
                </div>
              <div>
                <button className='btn' onClick={()=>handleCart(product)}><i class="fa-solid fa-cart-shopping fs-2"  style={{color:"green"}} >
                  </i></button></div>
              




            </div>


                </div>
           
            </div>
          </div>
         </div>
    
    </>
  )
}

export default View